import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  const { data, error } = await supabase
    .from('builds')
    .select(`
      *,
      car:cars(*),
      build_parts(
        part:parts(*)
      )
    `)
    .eq('id', params.id)
    .single();

  if (error) {
    if (error.code === 'PGRST116') {
      return NextResponse.json({ error: 'Build not found' }, { status: 404 });
    }
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const body = await request.json();
  const { name, partIds, builderId } = body;

  if (!builderId) {
    return NextResponse.json({ error: 'builderId is required' }, { status: 400 });
  }

  // Verify ownership
  const { data: existing, error: fetchError } = await supabase
    .from('builds')
    .select('builder_id')
    .eq('id', params.id)
    .single();

  if (fetchError) {
    return NextResponse.json({ error: 'Build not found' }, { status: 404 });
  }

  if (existing.builder_id !== builderId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
  }

  // Update build name if provided
  if (name) {
    const { error: updateError } = await supabase
      .from('builds')
      .update({ name })
      .eq('id', params.id);

    if (updateError) {
      return NextResponse.json({ error: updateError.message }, { status: 500 });
    }
  }

  // Update parts if provided
  if (partIds) {
    // Enforce one part per category
    if (partIds.length > 0) {
      const { data: parts, error: partsError } = await supabase
        .from('parts')
        .select('id, category')
        .in('id', partIds);

      if (partsError) {
        return NextResponse.json({ error: partsError.message }, { status: 500 });
      }

      const categories = parts?.map((p) => p.category) ?? [];
      const uniqueCategories = new Set(categories);
      if (categories.length !== uniqueCategories.size) {
        return NextResponse.json(
          { error: 'Only one part per category is allowed' },
          { status: 400 }
        );
      }
    }

    // Delete existing parts and insert new ones
    await supabase.from('build_parts').delete().eq('build_id', params.id);

    if (partIds.length > 0) {
      const buildParts = partIds.map((partId: string) => ({
        build_id: params.id,
        part_id: partId,
      }));

      const { error: insertError } = await supabase
        .from('build_parts')
        .insert(buildParts);

      if (insertError) {
        return NextResponse.json({ error: insertError.message }, { status: 500 });
      }
    }
  }

  // Return updated build
  const { data: updated, error: getError } = await supabase
    .from('builds')
    .select(`
      *,
      car:cars(*),
      build_parts(
        part:parts(*)
      )
    `)
    .eq('id', params.id)
    .single();

  if (getError) {
    return NextResponse.json({ error: getError.message }, { status: 500 });
  }

  return NextResponse.json(updated);
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const { searchParams } = new URL(request.url);
  const builderId = searchParams.get('builderId');

  if (!builderId) {
    return NextResponse.json({ error: 'builderId is required' }, { status: 400 });
  }

  // Verify ownership
  const { data: existing, error: fetchError } = await supabase
    .from('builds')
    .select('builder_id')
    .eq('id', params.id)
    .single();

  if (fetchError) {
    return NextResponse.json({ error: 'Build not found' }, { status: 404 });
  }

  if (existing.builder_id !== builderId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
  }

  const { error: deleteError } = await supabase
    .from('builds')
    .delete()
    .eq('id', params.id);

  if (deleteError) {
    return NextResponse.json({ error: deleteError.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
