import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const body = await request.json();
  const { builderId } = body;

  if (!builderId) {
    return NextResponse.json({ error: 'builderId is required' }, { status: 400 });
  }

  // Get original build
  const { data: original, error: fetchError } = await supabase
    .from('builds')
    .select('*')
    .eq('id', params.id)
    .single();

  if (fetchError || !original) {
    return NextResponse.json({ error: 'Build not found' }, { status: 404 });
  }

  // Get original build parts
  const { data: originalParts } = await supabase
    .from('build_parts')
    .select('part_id')
    .eq('build_id', params.id);

  // Create cloned build
  const { data: newBuild, error: buildError } = await supabase
    .from('builds')
    .insert({
      name: `${original.name} (Clone)`,
      builder_id: builderId,
      car_id: original.car_id,
      cloned_from_id: original.id,
    })
    .select()
    .single();

  if (buildError || !newBuild) {
    return NextResponse.json({ error: buildError?.message ?? 'Failed to create build' }, { status: 500 });
  }

  // Copy parts
  if (originalParts && originalParts.length > 0) {
    const clonedParts = originalParts.map((bp) => ({
      build_id: newBuild.id,
      part_id: bp.part_id,
    }));

    const { error: partsError } = await supabase
      .from('build_parts')
      .insert(clonedParts);

    if (partsError) {
      await supabase.from('builds').delete().eq('id', newBuild.id);
      return NextResponse.json({ error: partsError.message }, { status: 500 });
    }
  }

  return NextResponse.json(newBuild, { status: 201 });
}
