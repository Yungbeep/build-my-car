import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import BuildCard from '@/components/BuildCard';
import type { BuildWithDetails } from '@/types';

export const revalidate = 0;

export default async function HomePage() {
  const { data: featuredBuilds } = await supabase
    .from('builds')
    .select(`*, car:cars(*), build_parts(part:parts(*))`)
    .eq('featured', true)
    .order('created_at', { ascending: false });

  const { data: recentBuilds } = await supabase
    .from('builds')
    .select(`*, car:cars(*), build_parts(part:parts(*))`)
    .order('created_at', { ascending: false })
    .limit(6);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-600/10 via-gray-950 to-gray-950" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-100 max-w-3xl">
            Plan Your Dream{' '}
            <span className="text-orange-500">Car Build.</span>
          </h1>
          <p className="mt-4 text-lg text-gray-400 max-w-xl">
            Choose your car. Pick your parts. Share with the world.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/build/new"
              className="inline-flex items-center px-6 py-3 bg-orange-600 text-white font-semibold rounded-lg hover:bg-orange-500 transition-colors"
            >
              Start a Build
            </Link>
            <Link
              href="/builds"
              className="inline-flex items-center px-6 py-3 bg-gray-800 text-gray-100 font-semibold rounded-lg border border-gray-700 hover:bg-gray-700 transition-colors"
            >
              Browse Builds
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Builds */}
      {featuredBuilds && featuredBuilds.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-2xl font-bold text-gray-100 mb-6">Featured Builds</h2>
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            {(featuredBuilds as unknown as BuildWithDetails[]).map((build) => (
              <div key={build.id} className="min-w-[280px] max-w-[320px] shrink-0">
                <BuildCard build={build} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Recent Builds */}
      {recentBuilds && recentBuilds.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-100">Recent Builds</h2>
            <Link href="/builds" className="text-sm text-orange-400 hover:text-orange-300">
              View All
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {(recentBuilds as unknown as BuildWithDetails[]).map((build) => (
              <BuildCard key={build.id} build={build} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
