'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';
import { registerGsapPlugins } from '@/components/motion/gsap-config';

export interface AccordionItem {
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
  surface?: 'light' | 'dark';
}

export function Accordion({ items, surface = 'light' }: AccordionProps) {
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const isFirstRender = useRef(true);
  const isDark = surface === 'dark';

  useEffect(() => {
    registerGsapPlugins();
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    panelRefs.current.forEach((panel, idx) => {
      if (!panel) return;
      const shouldOpen = openIndex === idx;
      gsap.killTweensOf(panel);

      if (isFirstRender.current || reduceMotion) {
        gsap.set(panel, {
          height: shouldOpen ? 'auto' : 0,
          opacity: shouldOpen ? 1 : 0,
        });
        return;
      }

      if (shouldOpen) {
        gsap.fromTo(
          panel,
          { height: 0, opacity: 0 },
          {
            height: 'auto',
            opacity: 1,
            duration: 0.28,
            ease: 'power2.out',
            onComplete: () => ScrollTrigger.refresh(),
          }
        );
      } else {
        gsap.to(panel, {
          height: 0,
          opacity: 0,
          duration: 0.22,
          ease: 'power2.inOut',
          onComplete: () => ScrollTrigger.refresh(),
        });
      }
    });

    isFirstRender.current = false;
  }, [openIndex]);

  return (
    <div
      className={`divide-y rounded-xl border ${
        isDark
          ? 'divide-white/10 border-white/12 bg-navy-elevated/60'
          : 'divide-mist-border border-mist-border bg-white'
      }`}
      data-animate="accordion-group"
    >
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const triggerId = `${baseId}-trigger-${idx}`;
        const panelId = `${baseId}-panel-${idx}`;

        return (
          <div key={item.question}>
            <h3>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className={`flex w-full items-center justify-between gap-4 px-5 py-5 text-left font-display text-[1.0625rem] font-semibold leading-snug transition-colors sm:px-6 ${
                  isDark
                    ? 'text-white hover:text-aqua'
                    : 'text-navy hover:text-teal-accessible'
                }`}
              >
                <span>{item.question}</span>
                <ChevronDown
                  aria-hidden="true"
                  className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                    isDark ? 'text-aqua' : 'text-teal-accessible'
                  } ${isOpen ? 'rotate-180' : ''}`}
                />
              </button>
            </h3>
            <div
              ref={(el) => {
                panelRefs.current[idx] = el;
              }}
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              style={{
                height: idx === 0 ? 'auto' : 0,
                opacity: idx === 0 ? 1 : 0,
                overflow: 'hidden',
              }}
            >
              <p
                className={`px-5 pb-5 pr-10 text-[0.98rem] leading-[1.7] sm:px-6 ${
                  isDark ? 'text-slate-on-dark' : 'text-blue-grey'
                }`}
              >
                {item.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
