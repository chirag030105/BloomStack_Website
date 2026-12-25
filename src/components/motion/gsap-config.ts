'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

let registered = false;

export function registerGsapPlugins() {
  if (typeof window === 'undefined' || registered) return;
  gsap.registerPlugin(ScrollTrigger, SplitText);
  registered = true;
}

export const MOTION_CONFIG = {
  duration: {
    fast: 0.28,
    base: 0.55,
    slow: 0.85,
  },
  ease: {
    out: 'power3.out',
    inOut: 'power2.inOut',
    soft: 'power2.out',
  },
  stagger: {
    tight: 0.055,
    base: 0.085,
    wide: 0.12,
  },
  breakpoints: {
    desktop: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
    mobileOrTablet: '(max-width: 1023px) and (prefers-reduced-motion: no-preference)',
    finePointer: '(hover: hover) and (pointer: fine) and (min-width: 1024px) and (prefers-reduced-motion: no-preference)',
    reduced: '(prefers-reduced-motion: reduce)',
  },
} as const;
