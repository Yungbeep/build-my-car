import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import type { Part } from '@/types';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const carId = searchParams.get('carId');
  const category = searchParams.get('category');

  if (!carId) {
    return NextResponse.json({ error: 'carId is required' }, { status: 400 });
  }

  const { data, error } = await supabase
    .from('part_compatibility')
    .select('part:parts(*)')
    .eq('car_id', carId);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  // Extract parts from the join result and filter by category if provided
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let parts: Part[] = (data ?? []).map((row: any) => row.part).filter(Boolean);

  if (category) {
    parts = parts.filter((p) => p.category === category);
  }

  return NextResponse.json(parts);
}
