import React from 'react';
import {
  Building2,
  Factory,
  GraduationCap,
  HeartPulse,
  Landmark,
  Rocket,
  ShoppingBag,
  Users2,
} from 'lucide-react';

const INDUSTRY_ICON_MAP = {
  healthcare: HeartPulse,
  education: GraduationCap,
  finance: Landmark,
  'e-commerce': ShoppingBag,
  'real-estate': Building2,
  manufacturing: Factory,
  startups: Rocket,
  enterprises: Users2,
} as const;

interface IndustryBadgeProps {
  id: string;
  size?: 'sm' | 'md';
}

export function IndustryBadge({ id, size = 'sm' }: IndustryBadgeProps) {
  const Icon = INDUSTRY_ICON_MAP[id as keyof typeof INDUSTRY_ICON_MAP] ?? Building2;
  const dims = size === 'md' ? 'h-11 w-11 rounded-xl' : 'h-9 w-9 rounded-lg';
  const iconDims = size === 'md' ? 'h-5 w-5' : 'h-4 w-4';

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center bg-teal-soft text-teal-accessible border border-teal/20 transition-colors duration-200 group-hover:bg-navy group-hover:text-aqua group-hover:border-navy ${dims}`}
      aria-hidden="true"
    >
      <Icon className={iconDims} />
    </span>
  );
}
