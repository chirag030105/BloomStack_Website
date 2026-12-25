'use client';

import React, { useRef } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';
import { MOTION_CONFIG, registerGsapPlugins } from './gsap-config';
import { initSectionReveals } from './reveal-utils';
import { initServiceVisualAnimations } from './service-animations';

interface MotionProviderProps {
  children: React.ReactNode;
}

/**
 * Central GSAP motion orchestrator keyed to pathname.
 * - All HTML content stays visible by default without JS or under reduced motion.
 * - Uses gsap.matchMedia() for desktop, mobile/tablet, fine-pointer, and reduced motion.
 * - Scopes and cleanly reverts every ScrollTrigger, SplitText, and listener on navigation/unmount.
 */
export function MotionProvider({ children }: MotionProviderProps) {
  const pathname = usePathname();
  const scopeRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      const root = scopeRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();
      const splitInstances: SplitText[] = [];
      const cleanupListeners: (() => void)[] = [];

      // Motion-enabled desktop + mobile shared choreographies
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // 1. Subtle navbar mount entrance
        const navbar = root.querySelector('[data-animate="navbar"]');
        if (navbar) {
          gsap.from(navbar, {
            y: -12,
            opacity: 0.92,
            duration: 0.42,
            ease: MOTION_CONFIG.ease.out,
            clearProps: 'transform,opacity',
          });
        }

        // 2. Hero headline & supporting sequence (LCP-safe opacity floor on H1)
        const heroHeading = root.querySelector('[data-animate="hero-heading"]');
        const heroCopy = root.querySelectorAll('[data-animate="hero-copy"]');
        const heroCtas = root.querySelector('[data-animate="hero-ctas"]');
        const heroVisual = root.querySelector('[data-animate="hero-visual"]');

        const runHeroSequence = () => {
          const tl = gsap.timeline({ defaults: { ease: MOTION_CONFIG.ease.out } });

          if (heroHeading && heroHeading instanceof HTMLElement) {
            try {
              const split = SplitText.create(heroHeading, {
                type: 'lines,words',
                aria: 'auto',
              });
              splitInstances.push(split);
              tl.from(split.words, {
                y: 16,
                opacity: 0.92,
                duration: 0.5,
                stagger: 0.025,
                clearProps: 'transform,opacity',
              });
            } catch {
              tl.from(heroHeading, {
                y: 14,
                opacity: 0.92,
                duration: 0.45,
                clearProps: 'transform,opacity',
              });
            }
          }

          if (heroCopy.length > 0) {
            tl.from(
              heroCopy,
              {
                y: 14,
                opacity: 0.85,
                duration: 0.46,
                stagger: 0.06,
                clearProps: 'transform,opacity',
              },
              '-=0.34'
            );
          }

          if (heroCtas) {
            tl.from(
              heroCtas,
              {
                y: 12,
                opacity: 0.9,
                duration: 0.4,
                clearProps: 'transform,opacity',
              },
              '-=0.28'
            );
          }

          if (heroVisual) {
            const layers = heroVisual.querySelectorAll('[data-hero-layer]');
            tl.from(
              heroVisual,
              {
                y: 22,
                opacity: 0.88,
                duration: 0.62,
                clearProps: 'transform,opacity',
              },
              '-=0.46'
            );
            if (layers.length > 0) {
              tl.from(
                layers,
                {
                  y: 10,
                  opacity: 0.78,
                  duration: 0.48,
                  stagger: 0.075,
                  clearProps: 'transform,opacity',
                },
                '-=0.44'
              );
            }
          }
        };

        if ('fonts' in document) {
          Promise.race([
            document.fonts.ready.catch(() => undefined),
            new Promise<void>((res) => window.setTimeout(res, 280)),
          ]).then(() => {
            if (root.isConnected) runHeroSequence();
          });
        } else {
          runHeroSequence();
        }

        // 3. Modular section, media, process, and service-visual reveals
        initSectionReveals(root);
        initServiceVisualAnimations(root);
      });

      // Desktop scroll-linked depth parallax & process progress rail
      mm.add(MOTION_CONFIG.breakpoints.desktop, () => {
        const heroVisual = root.querySelector<HTMLElement>('[data-animate="hero-visual"]');
        if (heroVisual) {
          gsap.to(heroVisual, {
            y: -26,
            ease: 'none',
            scrollTrigger: {
              trigger: heroVisual,
              start: 'top 25%',
              end: 'bottom top',
              scrub: 0.6,
            },
          });
        }

        const progressBar = root.querySelector<HTMLElement>('[data-animate="process-progress"]');
        const processTrack = root.querySelector<HTMLElement>('[data-animate="process-track"]');
        if (progressBar && processTrack) {
          gsap.fromTo(
            progressBar,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: processTrack,
                start: 'top 75%',
                end: 'bottom 55%',
                scrub: 0.4,
              },
            }
          );
        }
      });

      // Fine-pointer desktop only: magnetic buttons + subtle perspective card tilt + hero accent shift
      mm.add(MOTION_CONFIG.breakpoints.finePointer, () => {
        const tiltCards = root.querySelectorAll<HTMLElement>('[data-tilt-card="true"]');
        tiltCards.forEach((card) => {
          const rx = gsap.quickTo(card, 'rotationX', { duration: 0.35, ease: 'power2.out' });
          const ry = gsap.quickTo(card, 'rotationY', { duration: 0.35, ease: 'power2.out' });

          const onMove = (e: MouseEvent) => {
            const rect = card.getBoundingClientRect();
            const px = (e.clientX - rect.left) / rect.width - 0.5;
            const py = (e.clientY - rect.top) / rect.height - 0.5;
            gsap.set(card, { transformPerspective: 1000 });
            rx(-py * 2.2);
            ry(px * 2.6);
          };
          const onLeave = () => {
            rx(0);
            ry(0);
          };

          card.addEventListener('mousemove', onMove);
          card.addEventListener('mouseleave', onLeave);
          cleanupListeners.push(() => {
            card.removeEventListener('mousemove', onMove);
            card.removeEventListener('mouseleave', onLeave);
          });
        });

        const magnetics = root.querySelectorAll<HTMLElement>('[data-magnetic="true"]');
        magnetics.forEach((btn) => {
          const xTo = gsap.quickTo(btn, 'x', { duration: 0.25, ease: 'power3.out' });
          const yTo = gsap.quickTo(btn, 'y', { duration: 0.25, ease: 'power3.out' });

          const onMove = (e: MouseEvent) => {
            const rect = btn.getBoundingClientRect();
            const relX = (e.clientX - rect.left - rect.width / 2) * 0.14;
            const relY = (e.clientY - rect.top - rect.height / 2) * 0.18;
            xTo(Math.max(-6, Math.min(6, relX)));
            yTo(Math.max(-5, Math.min(5, relY)));
          };
          const onLeave = () => {
            xTo(0);
            yTo(0);
          };

          btn.addEventListener('mousemove', onMove);
          btn.addEventListener('mouseleave', onLeave);
          cleanupListeners.push(() => {
            btn.removeEventListener('mousemove', onMove);
            btn.removeEventListener('mouseleave', onLeave);
          });
        });

        const heroVisual = root.querySelector<HTMLElement>('[data-animate="hero-visual"]');
        if (heroVisual) {
          const floatCard = heroVisual.querySelector<HTMLElement>('[data-hero-layer="float"]');
          if (floatCard) {
            const xTo = gsap.quickTo(floatCard, 'x', { duration: 0.45, ease: 'power2.out' });
            const yTo = gsap.quickTo(floatCard, 'y', { duration: 0.45, ease: 'power2.out' });
            const onMove = (e: MouseEvent) => {
              const rect = heroVisual.getBoundingClientRect();
              const dx = (e.clientX - rect.left) / rect.width - 0.5;
              const dy = (e.clientY - rect.top) / rect.height - 0.5;
              xTo(dx * 10);
              yTo(dy * 8);
            };
            const onLeave = () => {
              xTo(0);
              yTo(0);
            };
            heroVisual.addEventListener('mousemove', onMove);
            heroVisual.addEventListener('mouseleave', onLeave);
            cleanupListeners.push(() => {
              heroVisual.removeEventListener('mousemove', onMove);
              heroVisual.removeEventListener('mouseleave', onLeave);
            });
          }
        }
      });

      // Refresh ScrollTrigger cleanly after layout settles and images load
      const refreshTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 200);

      root.querySelectorAll('img').forEach((img) => {
        if (!img.complete) {
          const onLoad = () => ScrollTrigger.refresh();
          img.addEventListener('load', onLoad, { once: true });
          cleanupListeners.push(() => img.removeEventListener('load', onLoad));
        }
      });

      return () => {
        window.clearTimeout(refreshTimer);
        cleanupListeners.forEach((fn) => fn());
        splitInstances.forEach((s) => s.revert());
        mm.revert();
      };
    },
    { scope: scopeRef, dependencies: [pathname], revertOnUpdate: true }
  );

  return (
    <div ref={scopeRef} className="flex min-h-screen flex-col">
      {children}
    </div>
  );
}
