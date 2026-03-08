'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import ShareButton from '@/components/ShareButton';
import { formatCurrency, formatHp, calculateBuildStats } from '@/lib/utils';
import { getBuilderId, isOwner } from '@/lib/builder';
import { PART_CATEGORIES } from '@/types';
import type { BuildWithDetails } from '@/types';

export default function BuildPage() {
  const params = useParams();
  const router = useRouter();
  const [build, setBuild] = useState<BuildWithDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const buildId = params.id as string;

  useEffect(() => {
    fetch(`/api/builds/${buildId}`)
      .then((r) => {
        if (!r.ok) throw new Error('Not found');
        return r.json();
      })
      .then((data) => {
        setBuild(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, [buildId]);

  const handleClone = async () => {
    const res = await fetch(`/api/builds/${buildId}/clone`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ builderId: getBuilderId() }),
    });

    if (res.ok) {
      const newBuild = await res.json();
      router.push(`/build/${newBuild.id}/edit`);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    const res = await fetch(`/api/builds/${buildId}?builderId=${getBuilderId()}`, {
      method: 'DELETE',
    });

    if (res.ok) {
      router.push('/');
    } else {
      setDeleting(false);
      setShowDeleteConfirm(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="h-48 bg-gray-900 rounded-xl animate-pulse mb-6" />
        <div className="h-8 bg-gray-900 rounded animate-pulse mb-4 w-64" />
        <div className="h-64 bg-gray-900 rounded-xl animate-pulse" />
      </div>
    );
  }

  if (!build) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <h1 className="text-2xl font-bold text-gray-100 mb-2">Build Not Found</h1>
        <p className="text-gray-400 mb-6">This build may have been deleted.</p>
        <Link href="/">
          <Button>Go Home</Button>
        </Link>
      </div>
    );
  }

  const stats = calculateBuildStats(build);
  const owner = isOwner(build.builder_id);

  // Group parts by category
  const partsByCategory = build.build_parts.reduce(
    (acc, bp) => {
      const cat = bp.part.category;
      if (!acc[cat]) acc[cat] = [];
      acc[cat].push(bp.part);
      return acc;
    },
    {} as Record<string, typeof build.build_parts[0]['part'][]>
  );

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Car Hero */}
      <div className="bg-gray-900 rounded-xl border border-gray-800 overflow-hidden mb-6">
        <div className="aspect-[3/1] bg-gray-800 relative flex items-center justify-center">
          <div className="text-gray-600">
            <svg className="w-24 h-24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
            </svg>
          </div>
          <div className="absolute bottom-3 left-4">
            <p className="text-sm text-gray-400">
              {build.car.year} {build.car.make} {build.car.model} ({build.car.generation})
            </p>
          </div>
        </div>
      </div>

      {/* Build Name & Clone info */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-100">{build.name}</h1>
        {build.cloned_from_id && (
          <p className="text-sm text-gray-400 mt-1">
            Cloned from{' '}
            <Link href={`/build/${build.cloned_from_id}`} className="text-orange-400 hover:underline">
              original build
            </Link>
          </p>
        )}
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 text-center">
          <p className="text-sm text-gray-400">Total Cost</p>
          <p className="text-xl font-bold text-orange-400">{formatCurrency(stats.totalCost)}</p>
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 text-center">
          <p className="text-sm text-gray-400">Estimated Power</p>
          <p className="text-xl font-bold text-orange-400">{formatHp(stats.estimatedHp)}</p>
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 text-center">
          <p className="text-sm text-gray-400">Parts</p>
          <p className="text-xl font-bold text-gray-100">{stats.partsCount}</p>
        </div>
      </div>

      {/* Parts Table */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden mb-6">
        <div className="p-4 border-b border-gray-800">
          <h2 className="font-bold text-gray-100">Parts List</h2>
        </div>
        {build.build_parts.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No parts added yet.</p>
        ) : (
          <div className="divide-y divide-gray-800">
            {PART_CATEGORIES.filter((cat) => partsByCategory[cat.value]).map((cat) => (
              <div key={cat.value}>
                <div className="px-4 py-2 bg-gray-800/50">
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    {cat.label}
                  </span>
                </div>
                {partsByCategory[cat.value].map((part) => (
                  <div
                    key={part.id}
                    className="px-4 py-3 flex items-center justify-between"
                  >
                    <div>
                      <p className="text-gray-100 font-medium">{part.name}</p>
                      <p className="text-sm text-gray-400">{part.brand}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      {part.hp_gain > 0 && (
                        <Badge variant="accent">+{part.hp_gain} HP</Badge>
                      )}
                      <span className="font-semibold text-orange-400">
                        {formatCurrency(Number(part.price))}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-3">
        <Button onClick={handleClone}>Clone Build</Button>
        {owner && (
          <Link href={`/build/${buildId}/edit`}>
            <Button variant="secondary">Edit Build</Button>
          </Link>
        )}
        <ShareButton buildId={buildId} />
        {owner && (
          <>
            {showDeleteConfirm ? (
              <div className="flex items-center gap-2">
                <Button variant="danger" onClick={handleDelete} disabled={deleting}>
                  {deleting ? 'Deleting...' : 'Confirm Delete'}
                </Button>
                <Button variant="ghost" onClick={() => setShowDeleteConfirm(false)}>
                  Cancel
                </Button>
              </div>
            ) : (
              <Button variant="danger" onClick={() => setShowDeleteConfirm(true)}>
                Delete
              </Button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
