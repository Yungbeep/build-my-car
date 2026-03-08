import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const featured = searchParams.get('featured');
  const sort = searchParams.get('sort');
  const carId = searchParams.get('carId');

  let query = supabase
    .from('builds')
    .select(`
      *,
      car:cars(*),
      build_parts(
        part:parts(*)
      )
    `);

  if (featured === 'true') {
    query = query.eq('featured', true);
  }

  if (carId) {
    query = query.eq('car_id', carId);
  }

  switch (sort) {
    case 'recent':
      query = query.order('created_at', { ascending: false });
      break;
    case 'oldest':
      query = query.order('created_at', { ascending: true });
      break;
    default:
      query = query.order('created_at', { ascending: false });
  }

  const { data, error } = await query;

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { name, carId, builderId, partIds } = body;

  if (!name || !carId || !builderId) {
    return NextResponse.json(
      { error: 'name, carId, and builderId are required' },
      { status: 400 }
    );
  }

  // Enforce one part per category
  if (partIds && partIds.length > 0) {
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

  const { data: build, error: buildError } = await supabase
    .from('builds')
    .insert({
      name,
      car_id: carId,
      builder_id: builderId,
    })
    .select()
    .single();

  if (buildError) {
    return NextResponse.json({ error: buildError.message }, { status: 500 });
  }

  if (partIds && partIds.length > 0) {
    const buildParts = partIds.map((partId: string) => ({
      build_id: build.id,
      part_id: partId,
    }));

    const { error: partsError } = await supabase
      .from('build_parts')
      .insert(buildParts);

    if (partsError) {
      // Rollback build creation
      await supabase.from('builds').delete().eq('id', build.id);
      return NextResponse.json({ error: partsError.message }, { status: 500 });
    }
  }

  return NextResponse.json(build, { status: 201 });
}
