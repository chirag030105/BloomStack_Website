import React from 'react';
import { Code2, Cpu, Database, Layers, LayoutGrid, ShieldCheck } from 'lucide-react';

/**
 * Art-directed architectural interface visual for the BloomStack hero.
 * Clearly illustrative product/system layers — contains zero invented metrics or fake client work.
 */
export function HeroVisual() {
  return (
    <div
      className="relative mx-auto w-full max-w-[540px] lg:ml-auto lg:mr-0"
      aria-label="Layered interface panels and architecture diagram representing BloomStack's design and engineering work"
      role="img"
      data-animate="hero-visual"
    >
      {/* Subtle architectural frame glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-br from-teal/20 via-transparent to-aqua/10 blur-2xl"
      />

      {/* Back layer: System Architecture Grid */}
      <div
        data-hero-layer="back"
        className="relative rounded-2xl border border-aqua/20 bg-navy-elevated/95 p-5 shadow-[var(--shadow-dark)] sm:p-6"
      >
        {/* Top window chrome */}
        <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3.5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-aqua/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-teal" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
          </div>
          <span className="rounded-full border border-aqua/25 bg-navy/70 px-2.5 py-0.5 text-[0.7rem] font-medium tracking-[0.04em] text-aqua">
            Illustrative Architecture
          </span>
        </div>

        {/* Main layered layout */}
        <div className="grid grid-cols-12 gap-3.5">
          {/* Left rail: Design System tokens */}
          <div
            data-hero-layer="mid"
            className="col-span-5 rounded-xl border border-white/10 bg-navy/85 p-3.5"
          >
            <div className="mb-3 flex items-center gap-2 text-[0.74rem] font-semibold uppercase tracking-[0.06em] text-aqua">
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              UI System
            </div>
            <div className="space-y-2">
              <div className="h-2.5 w-4/5 rounded-full bg-white/25" />
              <div className="h-2 w-3/5 rounded-full bg-white/15" />
              <div className="grid grid-cols-3 gap-1.5 pt-2">
                <div className="h-7 rounded-md bg-teal/70" />
                <div className="h-7 rounded-md bg-aqua/80" />
                <div className="h-7 rounded-md border border-white/20 bg-navy-elevated" />
              </div>
              <div className="mt-2 h-8 rounded-md border border-aqua/30 bg-teal-accessible/35" />
            </div>
          </div>

          {/* Right rail: Application flow */}
          <div
            data-hero-layer="mid"
            className="col-span-7 flex flex-col justify-between gap-3 rounded-xl border border-white/10 bg-navy/85 p-3.5"
          >
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-[0.74rem] font-semibold uppercase tracking-[0.06em] text-aqua">
                <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                Core Application
              </span>
              <span className="h-2 w-2 rounded-full bg-aqua" />
            </div>

            {/* Minimal code structure representation */}
            <div className="space-y-1.5 font-mono text-[0.7rem] leading-tight text-slate-on-dark">
              <p><span className="text-aqua">domain</span>.workflow(<span className="text-white">intake</span>)</p>
              <p className="pl-3">→ <span className="text-white">validate</span>(schema)</p>
              <p className="pl-3">→ <span className="text-white">route</span>(permissions)</p>
              <p className="pl-3">→ <span className="text-aqua">review</span>(humanCheck)</p>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <div className="flex items-center gap-1.5 rounded-md border border-white/10 bg-navy-elevated px-2.5 py-1.5 text-[0.72rem] text-white">
                <Database className="h-3.5 w-3.5 text-aqua" aria-hidden="true" />
                Unified Data
              </div>
              <div className="flex items-center gap-1.5 rounded-md border border-white/10 bg-navy-elevated px-2.5 py-1.5 text-[0.72rem] text-white">
                <ShieldCheck className="h-3.5 w-3.5 text-aqua" aria-hidden="true" />
                Access Layer
              </div>
            </div>
          </div>

          {/* Bottom spanning layer: Connected capability pipeline */}
          <div
            data-hero-layer="front"
            className="col-span-12 rounded-xl border border-aqua/25 bg-gradient-to-r from-navy via-navy-elevated to-navy p-3.5"
          >
            <div className="mb-2.5 flex items-center justify-between text-[0.72rem] font-semibold uppercase tracking-[0.06em] text-slate-on-dark">
              <span className="inline-flex items-center gap-1.5 text-white">
                <Layers className="h-3.5 w-3.5 text-aqua" aria-hidden="true" />
                One Joined-Up Team
              </span>
              <span className="inline-flex items-center gap-1 text-aqua">
                <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                Design → Build → Automate
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {['Strategy & UX', 'Engineering', 'AI & Workflows'].map((label, idx) => (
                <div
                  key={label}
                  className="rounded-lg border border-white/10 bg-navy/85 px-2.5 py-2 text-center"
                >
                  <span className="block font-mono text-[0.65rem] text-aqua">0{idx + 1}</span>
                  <span className="mt-0.5 block text-[0.75rem] font-semibold text-white">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Subtle architectural accent bar placed below the card so nothing overlaps */}
      <div
        data-hero-layer="float"
        className="relative mt-4 flex items-center justify-between rounded-xl border border-aqua/25 bg-navy-elevated/95 px-4 py-3 text-[0.8rem] shadow-[var(--shadow-dark)] sm:inline-flex sm:max-w-[300px]"
      >
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-accessible text-white">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="font-display text-[0.82rem] font-bold text-white">Built for maintainability</p>
            <p className="text-[0.72rem] text-slate-on-dark">Clean architecture & clear handover</p>
          </div>
        </div>
      </div>
    </div>
  );
}
