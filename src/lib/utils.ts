import type { BuildWithDetails, BuildStats } from '@/types';

export function calculateBuildStats(build: BuildWithDetails): BuildStats {
  const parts = build.build_parts.map((bp) => bp.part);
  return {
    totalCost: parts.reduce((sum, p) => sum + Number(p.price), 0),
    estimatedHp: build.car.base_power + parts.reduce((sum, p) => sum + p.hp_gain, 0),
    partsCount: parts.length,
  };
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatHp(hp: number): string {
  return `${hp} HP`;
}

export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}
