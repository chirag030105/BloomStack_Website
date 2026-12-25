import React from 'react';
import {
  CheckCircle2,
  Cpu,
  Database,
  FileText,
  GitBranch,
  Globe,
  Layers,
  Layout,
  Monitor,
  Rocket,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Tablet,
  UserCheck,
  Workflow,
} from 'lucide-react';
import type { ServiceItem } from '@/content/services';

interface ServiceVisualProps {
  kind: ServiceItem['visualKind'];
  compact?: boolean;
}

/**
 * Six completely distinct, palette-locked architectural visual compositions.
 * Strictly illustrative (no invented client results or fake metrics).
 */
export function ServiceVisual({ kind, compact = false }: ServiceVisualProps) {
  const padding = compact ? 'p-4' : 'p-6 sm:p-7';

  if (kind === 'web') {
    return (
      <div
        className={`rounded-2xl border border-aqua/20 bg-navy-elevated ${padding} shadow-[var(--shadow-dark)]`}
        data-animate="service-visual-web"
      >
        <div className="mb-4 flex items-center justify-between text-[0.72rem] font-semibold uppercase tracking-[0.06em] text-aqua">
          <span className="inline-flex items-center gap-1.5">
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            Responsive Web Surface
          </span>
          <span className="text-slate-on-dark">Desktop · Tablet · Mobile</span>
        </div>
        <div className="grid grid-cols-12 items-end gap-3">
          <div className="col-span-7 rounded-lg border border-white/15 bg-navy p-3" data-web-frame="desktop">
            <div className="mb-2 flex items-center justify-between">
              <div className="flex gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-aqua" />
                <span className="h-1.5 w-1.5 rounded-full bg-teal" />
                <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
              </div>
              <Monitor className="h-3 w-3 text-slate-on-dark" aria-hidden="true" />
            </div>
            <div className="h-3 w-2/3 rounded bg-white/25" />
            <div className="mt-1.5 h-2 w-1/2 rounded bg-white/12" />
            <div className="mt-3 grid grid-cols-3 gap-1.5">
              <div className="h-9 rounded bg-teal/35 border border-teal/40" />
              <div className="h-9 rounded bg-navy-elevated border border-white/10" />
              <div className="h-9 rounded bg-navy-elevated border border-white/10" />
            </div>
          </div>
          <div className="col-span-3 rounded-lg border border-aqua/25 bg-navy p-2.5" data-web-frame="tablet">
            <div className="mb-2 flex justify-end">
              <Tablet className="h-3 w-3 text-aqua" aria-hidden="true" />
            </div>
            <div className="h-2.5 w-4/5 rounded bg-white/25" />
            <div className="mt-2 h-10 rounded bg-teal/30 border border-aqua/25" />
            <div className="mt-1.5 h-2 w-3/5 rounded bg-white/15" />
          </div>
          <div className="col-span-2 rounded-lg border border-aqua/35 bg-navy p-2" data-web-frame="mobile">
            <div className="mb-1.5 flex justify-center">
              <Smartphone className="h-3 w-3 text-aqua" aria-hidden="true" />
            </div>
            <div className="h-2 w-full rounded bg-aqua/40" />
            <div className="mt-1.5 h-6 rounded bg-white/10" />
            <div className="mt-1.5 h-3 w-full rounded bg-teal-accessible/70" />
          </div>
        </div>
        {!compact && (
          <div className="mt-4 grid grid-cols-3 gap-2 border-t border-white/10 pt-3.5 text-[0.72rem]" data-web-frame="meta">
            <div className="rounded-md bg-navy/85 px-2.5 py-2 text-center text-slate-on-dark">Semantic HTML</div>
            <div className="rounded-md bg-navy/85 px-2.5 py-2 text-center text-aqua">Responsive Grids</div>
            <div className="rounded-md bg-navy/85 px-2.5 py-2 text-center text-slate-on-dark">API Connected</div>
          </div>
        )}
      </div>
    );
  }

  if (kind === 'uiux') {
    return (
      <div
        className={`rounded-2xl border border-aqua/20 bg-navy-elevated ${padding} shadow-[var(--shadow-dark)]`}
        data-animate="service-visual-uiux"
      >
        <div className="mb-4 flex items-center justify-between text-[0.72rem] font-semibold uppercase tracking-[0.06em] text-aqua">
          <span className="inline-flex items-center gap-1.5">
            <Layout className="h-3.5 w-3.5" aria-hidden="true" />
            Wireframe → Design System
          </span>
        </div>
        <div className="grid grid-cols-2 gap-3.5">
          {/* Low-fidelity wireframe */}
          <div className="rounded-lg border border-dashed border-white/25 bg-navy/60 p-3" data-uiux-pane="wire">
            <p className="mb-2 text-[0.68rem] font-medium uppercase tracking-[0.05em] text-slate-on-dark">
              Wireframe
            </p>
            <div className="space-y-2">
              <div className="h-2.5 w-3/4 rounded-sm border border-white/25" />
              <div className="h-10 rounded-sm border border-dashed border-white/20" />
              <div className="grid grid-cols-2 gap-1.5">
                <div className="h-5 rounded-sm border border-white/20" />
                <div className="h-5 rounded-sm border border-white/20" />
              </div>
            </div>
          </div>
          {/* High-fidelity component panel */}
          <div className="rounded-lg border border-aqua/35 bg-navy p-3" data-uiux-pane="hifi">
            <p className="mb-2 text-[0.68rem] font-medium uppercase tracking-[0.05em] text-aqua">
              Component UI
            </p>
            <div className="space-y-2">
              <div className="h-2.5 w-3/4 rounded-full bg-white/85" />
              <div className="h-10 rounded-md bg-gradient-to-r from-teal-accessible/60 to-aqua/30 border border-aqua/30" />
              <div className="grid grid-cols-2 gap-1.5">
                <div className="h-5 rounded bg-aqua text-center text-[0.62rem] font-bold leading-5 text-navy">
                  Primary
                </div>
                <div className="h-5 rounded border border-white/25 text-center text-[0.62rem] font-medium leading-5 text-white">
                  Secondary
                </div>
              </div>
            </div>
          </div>
        </div>
        {!compact && (
          <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3.5 text-[0.72rem]" data-uiux-pane="tokens">
            <div className="flex items-center gap-1.5">
              <span className="h-3.5 w-3.5 rounded-full bg-navy border border-white/30" />
              <span className="h-3.5 w-3.5 rounded-full bg-teal" />
              <span className="h-3.5 w-3.5 rounded-full bg-aqua" />
              <span className="h-3.5 w-3.5 rounded-full bg-mist" />
              <span className="ml-1 text-slate-on-dark">Shared Tokens</span>
            </div>
            <span className="text-aqua font-medium">Prototype → Handoff</span>
          </div>
        )}
      </div>
    );
  }

  if (kind === 'custom') {
    return (
      <div
        className={`rounded-2xl border border-aqua/20 bg-navy-elevated ${padding} shadow-[var(--shadow-dark)]`}
        data-animate="service-visual-custom"
      >
        <div className="mb-4 flex items-center justify-between text-[0.72rem] font-semibold uppercase tracking-[0.06em] text-aqua">
          <span className="inline-flex items-center gap-1.5">
            <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
            Connected System Architecture
          </span>
        </div>
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-2">
            {['Legacy Tool', 'Core API', 'External App'].map((node) => (
              <div
                key={node}
                data-custom-node="top"
                className="rounded-lg border border-white/15 bg-navy px-2 py-2.5 text-center text-[0.72rem] font-medium text-white"
              >
                {node}
              </div>
            ))}
          </div>
          <div className="flex items-center justify-center gap-6 text-aqua" aria-hidden="true">
            <span className="h-5 w-px bg-aqua/50" />
            <span className="h-5 w-px bg-aqua/50" />
            <span className="h-5 w-px bg-aqua/50" />
          </div>
          <div
            data-custom-node="hub"
            className="flex items-center justify-between rounded-xl border border-aqua/35 bg-teal-accessible/30 px-4 py-3"
          >
            <div className="flex items-center gap-2.5">
              <Layers className="h-4 w-4 text-aqua" aria-hidden="true" />
              <span className="font-display text-[0.85rem] font-bold text-white">
                Custom Business Platform
              </span>
            </div>
            <ShieldCheck className="h-4 w-4 text-aqua" aria-hidden="true" />
          </div>
          {!compact && (
            <div className="grid grid-cols-2 gap-2 text-[0.72rem]" data-custom-node="base">
              <div className="rounded-lg border border-white/10 bg-navy px-3 py-2 text-slate-on-dark">
                Role-based permissions
              </div>
              <div className="rounded-lg border border-white/10 bg-navy px-3 py-2 text-aqua">
                Staged modernization
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (kind === 'crm-erp') {
    return (
      <div
        className={`rounded-2xl border border-aqua/20 bg-navy-elevated ${padding} shadow-[var(--shadow-dark)]`}
        data-animate="service-visual-crm"
      >
        <div className="mb-4 flex items-center justify-between text-[0.72rem] font-semibold uppercase tracking-[0.06em] text-aqua">
          <span className="inline-flex items-center gap-1.5">
            <Database className="h-3.5 w-3.5" aria-hidden="true" />
            Unified CRM &amp; ERP Layer
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[
            { stage: 'Leads', items: ['Account A', 'Inquiry B'] },
            { stage: 'Approvals', items: ['PO Review', 'Quote C'] },
            { stage: 'Operations', items: ['Stock Sync', 'Dispatch'] },
          ].map((col) => (
            <div key={col.stage} className="rounded-lg border border-white/10 bg-navy p-2.5" data-crm-col="true">
              <p className="mb-2 text-[0.68rem] font-semibold uppercase tracking-[0.05em] text-aqua">
                {col.stage}
              </p>
              <div className="space-y-1.5">
                {col.items.map((item) => (
                  <div
                    key={item}
                    className="rounded border border-white/10 bg-navy-elevated px-2 py-1.5 text-[0.7rem] text-slate-on-dark"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-3 rounded-lg border border-aqua/25 bg-navy px-3 py-2 text-center text-[0.72rem] font-medium text-aqua">
          Single shared data source · Role-based permissions
        </div>
        {!compact && (
          <div className="mt-3 grid grid-cols-3 gap-2 text-[0.7rem] text-center text-slate-on-dark" data-crm-col="meta">
            <div className="rounded bg-navy/85 px-2 py-1.5">Audit trail</div>
            <div className="rounded bg-navy/85 px-2 py-1.5">Data migration</div>
            <div className="rounded bg-navy/85 px-2 py-1.5">Team reporting</div>
          </div>
        )}
      </div>
    );
  }

  if (kind === 'ai') {
    return (
      <div
        className={`rounded-2xl border border-aqua/20 bg-navy-elevated ${padding} shadow-[var(--shadow-dark)]`}
        data-animate="service-visual-ai"
      >
        <div className="mb-4 flex items-center justify-between text-[0.72rem] font-semibold uppercase tracking-[0.06em] text-aqua">
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            AI Workflow with Human Oversight
          </span>
        </div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          <div className="rounded-lg border border-white/12 bg-navy p-3" data-ai-step="1">
            <FileText className="mb-1.5 h-4 w-4 text-aqua" aria-hidden="true" />
            <p className="text-[0.75rem] font-semibold text-white">Document Input</p>
            <p className="mt-0.5 text-[0.68rem] text-slate-on-dark">Extract &amp; classify</p>
          </div>
          <div className="rounded-lg border border-aqua/40 bg-teal-accessible/30 p-3" data-ai-step="2">
            <UserCheck className="mb-1.5 h-4 w-4 text-aqua" aria-hidden="true" />
            <p className="text-[0.75rem] font-semibold text-white">Human Review</p>
            <p className="mt-0.5 text-[0.68rem] text-slate-on-dark">Verify &amp; approve</p>
          </div>
          <div className="rounded-lg border border-white/12 bg-navy p-3" data-ai-step="3">
            <Workflow className="mb-1.5 h-4 w-4 text-aqua" aria-hidden="true" />
            <p className="text-[0.75rem] font-semibold text-white">System Action</p>
            <p className="mt-0.5 text-[0.68rem] text-slate-on-dark">Route &amp; update</p>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-center gap-1.5 text-[0.72rem] text-slate-on-dark">
          <Cpu className="h-3.5 w-3.5 text-aqua" aria-hidden="true" />
          Evaluated against realistic test cases before rollout
        </div>
        {!compact && (
          <div className="mt-3 rounded-lg border border-white/10 bg-navy px-3 py-2 text-[0.72rem] text-slate-on-dark text-center" data-ai-step="4">
            Fallback path: escalate uncertain cases to a team member
          </div>
        )}
      </div>
    );
  }

  // kind === 'product'
  return (
    <div
      className={`rounded-2xl border border-aqua/20 bg-navy-elevated ${padding} shadow-[var(--shadow-dark)]`}
      data-animate="service-visual-product"
    >
      <div className="mb-4 flex items-center justify-between text-[0.72rem] font-semibold uppercase tracking-[0.06em] text-aqua">
        <span className="inline-flex items-center gap-1.5">
          <Rocket className="h-3.5 w-3.5" aria-hidden="true" />
          Product Lifecycle Roadmap
        </span>
      </div>
      <div className="space-y-2.5">
        {[
          { phase: '01', name: 'Discovery & Scope', status: 'Core assumptions tested' },
          { phase: '02', name: 'Prototype & MVP', status: 'Focused first release' },
          { phase: '03', name: 'Launch & Iterate', status: 'Guided by real usage' },
        ].map((item) => (
          <div
            key={item.phase}
            data-product-stage={item.phase}
            className="flex items-center justify-between rounded-lg border border-white/12 bg-navy px-3.5 py-2.5"
          >
            <div className="flex items-center gap-3">
              <span className="font-mono text-[0.72rem] font-bold text-aqua">{item.phase}</span>
              <div>
                <p className="text-[0.8rem] font-semibold text-white">{item.name}</p>
                <p className="text-[0.7rem] text-slate-on-dark">{item.status}</p>
              </div>
            </div>
            <CheckCircle2 className="h-4 w-4 shrink-0 text-aqua/80" aria-hidden="true" />
          </div>
        ))}
        {!compact && (
          <div
            data-product-stage="04"
            className="flex items-center justify-between rounded-lg border border-aqua/30 bg-teal-accessible/25 px-3.5 py-2.5 text-[0.74rem]"
          >
            <span className="font-semibold text-white">Continuous feedback loop</span>
            <span className="text-aqua">Prioritize next release</span>
          </div>
        )}
      </div>
    </div>
  );
}
