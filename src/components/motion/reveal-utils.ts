'use client';

import gsap from 'gsap';
import { MOTION_CONFIG } from './gsap-config';

/**
 * Only animate opacity from 0 when the element starts below the viewport fold,
 * so above-the-fold or fast-scrolled content never flashes invisible.
 */
function isBelowFold(el: Element): boolean {
  const rect = el.getBoundingClientRect();
  return rect.top > window.innerHeight * 0.96;
}

export function initSectionReveals(root: HTMLElement) {
  // Section headers
  root.querySelectorAll<HTMLElement>('[data-animate="section-header"]').forEach((el) => {
    if (!isBelowFold(el)) return;
    gsap.from(el, {
      y: 20,
      opacity: 0,
      duration: MOTION_CONFIG.duration.base,
      ease: MOTION_CONFIG.ease.out,
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: el,
        start: 'top 92%',
        once: true,
      },
    });
  });

  // Staggered grids & card groups
  root.querySelectorAll<HTMLElement>('[data-animate="stagger-grid"]').forEach((grid) => {
    if (!isBelowFold(grid)) return;
    const cards = grid.querySelectorAll(':scope > *');
    if (cards.length === 0) return;
    gsap.from(cards, {
      y: 24,
      opacity: 0,
      duration: MOTION_CONFIG.duration.base,
      stagger: MOTION_CONFIG.stagger.base,
      ease: MOTION_CONFIG.ease.out,
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: grid,
        start: 'top 90%',
        once: true,
      },
    });
  });

  // Generic fade-up blocks
  root.querySelectorAll<HTMLElement>('[data-animate="fade-up"]').forEach((el) => {
    if (!isBelowFold(el)) return;
    gsap.from(el, {
      y: 22,
      opacity: 0,
      duration: MOTION_CONFIG.duration.base,
      ease: MOTION_CONFIG.ease.out,
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: el,
        start: 'top 92%',
        once: true,
      },
    });
  });

  // Local SVG / diagram media reveals (subtle depth scale + opacity)
  root.querySelectorAll<HTMLElement>('[data-animate="media-reveal"]').forEach((el) => {
    if (!isBelowFold(el)) return;
    gsap.from(el, {
      y: 18,
      scale: 0.982,
      opacity: 0,
      duration: 0.62,
      ease: MOTION_CONFIG.ease.out,
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: el,
        start: 'top 92%',
        once: true,
      },
    });
  });

  // Process 6-stage timeline sequence
  root.querySelectorAll<HTMLElement>('[data-animate="process-track"]').forEach((track) => {
    if (!isBelowFold(track)) return;
    const steps = track.querySelectorAll('[data-process-step]');
    gsap.from(steps, {
      x: -18,
      opacity: 0,
      duration: 0.52,
      stagger: 0.085,
      ease: MOTION_CONFIG.ease.out,
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: track,
        start: 'top 88%',
        once: true,
      },
    });
  });

  // CTA band & footer restrained reveal
  root.querySelectorAll<HTMLElement>('[data-animate="cta-band"], [data-animate="footer"]').forEach((el) => {
    if (!isBelowFold(el)) return;
    gsap.from(el, {
      opacity: 0.92,
      y: 18,
      duration: 0.5,
      ease: MOTION_CONFIG.ease.out,
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: el, start: 'top 95%', once: true },
    });
  });

  // Forms stay immediately usable and readable
  const form = root.querySelector<HTMLElement>('[data-animate="form-fields"]');
  if (form) {
    gsap.from(form, {
      y: 12,
      opacity: 0.95,
      duration: 0.42,
      ease: MOTION_CONFIG.ease.out,
      clearProps: 'transform,opacity',
    });
  }
}
