import type { Database, PartCategory } from './supabase';

export type { PartCategory };

export type Car = Database['public']['Tables']['cars']['Row'];
export type Part = Database['public']['Tables']['parts']['Row'];
export type Build = Database['public']['Tables']['builds']['Row'];
export type BuildPart = Database['public']['Tables']['build_parts']['Row'];
export type PartCompatibility = Database['public']['Tables']['part_compatibility']['Row'];

export interface BuildWithDetails extends Build {
  car: Car;
  build_parts: { part: Part }[];
}

export interface BuildStats {
  totalCost: number;
  estimatedHp: number;
  partsCount: number;
}

export const PART_CATEGORIES: { value: PartCategory; label: string }[] = [
  { value: 'TURBO', label: 'Turbo' },
  { value: 'EXHAUST', label: 'Exhaust' },
  { value: 'SUSPENSION', label: 'Suspension' },
  { value: 'BRAKES', label: 'Brakes' },
  { value: 'WHEELS', label: 'Wheels' },
  { value: 'INTERCOOLER', label: 'Intercooler' },
  { value: 'ECU_TUNE', label: 'ECU Tune' },
];
