'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { registerGsapPlugins } from './gsap-config';

const STORAGE_KEY = 'bs_intro_seen';

/**
 * Brief session-once BloomStack preloader.
 * - Never blocks HTML when JS is disabled (renders nothing on SSR by default).
 * - Skips immediately when prefers-reduced-motion is enabled.
 * - Tracks real font readiness with a hard short cap (~1.2s max).
 */
export function SitePreloader() {
  const [visible, setVisible] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    try {
      if (sessionStorage.getItem(STORAGE_KEY) === '1') return;
      sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {
      return;
    }

    registerGsapPlugins();
    setVisible(true);
  }, []);

  useEffect(() => {
    if (!visible || !overlayRef.current) return;

    let cancelled = false;
    const ctx = gsap.context(() => {
      if (markRef.current) {
        gsap.fromTo(
          markRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' }
        );
      }
      if (barRef.current) {
        gsap.fromTo(
          barRef.current,
          { scaleX: 0 },
          { scaleX: 0.72, duration: 0.55, ease: 'power2.out', transformOrigin: 'left center' }
        );
      }
    }, overlayRef);

    const finish = () => {
      if (cancelled || !overlayRef.current) return;
      const tl = gsap.timeline({
        onComplete: () => {
          if (!cancelled) setVisible(false);
        },
      });
      if (barRef.current) {
        tl.to(barRef.current, { scaleX: 1, duration: 0.22, ease: 'power2.inOut' });
      }
      tl.to(overlayRef.current, {
        opacity: 0,
        yPercent: -4,
        duration: 0.38,
        ease: 'power3.inOut',
      });
    };

    const fontPromise =
      'fonts' in document ? document.fonts.ready.catch(() => undefined) : Promise.resolve();
    const minWait = new Promise<void>((res) => setTimeout(res, 420));
    const maxCap = new Promise<void>((res) => setTimeout(res, 1100));

    Promise.race([Promise.all([fontPromise, minWait]), maxCap]).then(finish);

    return () => {
      cancelled = true;
      ctx.revert();
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-navy text-white"
    >
      <div ref={markRef} className="flex flex-col items-center">
        <svg
          width="48"
          height="48"
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="mb-4"
        >
          <rect
            x="1"
            y="1"
            width="34"
            height="34"
            rx="9"
            fill="#112A45"
            stroke="rgba(130, 216, 207, 0.35)"
            strokeWidth="1.25"
          />
          <path d="M9 22.5L18 27L27 22.5L24.2 21.1L18 24.2L11.8 21.1L9 22.5Z" fill="#0F8B8D" />
          <path d="M9 17.75L18 22.25L27 17.75L24.2 16.35L18 19.45L11.8 16.35L9 17.75Z" fill="#3BB5B2" />
          <path d="M18 8.5L27 13L18 17.5L9 13L18 8.5Z" fill="#82D8CF" />
        </svg>
        <p className="font-display text-2xl font-extrabold tracking-[-0.03em]">
          Bloom<span className="text-aqua">Stack</span>
        </p>
        <div className="mt-5 h-[2px] w-36 overflow-hidden rounded-full bg-white/15">
          <div ref={barRef} className="h-full w-full bg-aqua" style={{ transform: 'scaleX(0)' }} />
        </div>
      </div>
    </div>
  );
}
