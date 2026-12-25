'use client';

import gsap from 'gsap';
import { MOTION_CONFIG } from './gsap-config';

/**
 * Distinct GSAP choreography for each of the six BloomStack service visuals
 * (works for both homepage compact cards and richer service-detail views).
 */
export function initServiceVisualAnimations(root: HTMLElement) {
  root.querySelectorAll<HTMLElement>('[data-animate="service-visual-web"]').forEach((el) => {
    const frames = el.querySelectorAll('[data-web-frame]');
    if (frames.length === 0) return;
    gsap.from(frames, {
      y: 18,
      opacity: 0,
      duration: 0.54,
      stagger: 0.09,
      ease: MOTION_CONFIG.ease.out,
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    });
  });

  root.querySelectorAll<HTMLElement>('[data-animate="service-visual-uiux"]').forEach((el) => {
    const wire = el.querySelector('[data-uiux-pane="wire"]');
    const hifi = el.querySelector('[data-uiux-pane="hifi"]');
    const tokens = el.querySelector('[data-uiux-pane="tokens"]');
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
    if (wire) tl.from(wire, { x: -16, opacity: 0, duration: 0.46, clearProps: 'transform,opacity' });
    if (hifi) tl.from(hifi, { x: 16, opacity: 0, duration: 0.5, clearProps: 'transform,opacity' }, '-=0.26');
    if (tokens) tl.from(tokens, { y: 10, opacity: 0, duration: 0.36, clearProps: 'transform,opacity' }, '-=0.18');
  });

  root.querySelectorAll<HTMLElement>('[data-animate="service-visual-custom"]').forEach((el) => {
    const nodes = el.querySelectorAll('[data-custom-node]');
    if (nodes.length === 0) return;
    gsap.from(nodes, {
      scale: 0.94,
      opacity: 0,
      duration: 0.48,
      stagger: 0.09,
      ease: MOTION_CONFIG.ease.out,
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    });
  });

  root.querySelectorAll<HTMLElement>('[data-animate="service-visual-crm"]').forEach((el) => {
    const cols = el.querySelectorAll('[data-crm-col]');
    if (cols.length === 0) return;
    gsap.from(cols, {
      y: 18,
      opacity: 0,
      duration: 0.5,
      stagger: 0.09,
      ease: MOTION_CONFIG.ease.out,
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    });
  });

  root.querySelectorAll<HTMLElement>('[data-animate="service-visual-ai"]').forEach((el) => {
    const steps = el.querySelectorAll('[data-ai-step]');
    if (steps.length === 0) return;
    gsap.from(steps, {
      x: -14,
      opacity: 0,
      duration: 0.46,
      stagger: 0.12,
      ease: MOTION_CONFIG.ease.out,
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    });
  });

  root.querySelectorAll<HTMLElement>('[data-animate="service-visual-product"]').forEach((el) => {
    const stages = el.querySelectorAll('[data-product-stage]');
    if (stages.length === 0) return;
    gsap.from(stages, {
      y: 14,
      opacity: 0,
      duration: 0.46,
      stagger: 0.1,
      ease: MOTION_CONFIG.ease.out,
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    });
  });
}
