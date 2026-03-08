'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import PartPicker from '@/components/PartPicker';
import BuildSummary from '@/components/BuildSummary';
import { getBuilderId, isOwner } from '@/lib/builder';
import type { BuildWithDetails, Part } from '@/types';

export default function EditBuildPage() {
  const params = useParams();
  const router = useRouter();
  const buildId = params.id as string;

  const [build, setBuild] = useState<BuildWithDetails | null>(null);
  const [selectedParts, setSelectedParts] = useState<Part[]>([]);
  const [buildName, setBuildName] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch(`/api/builds/${buildId}`)
      .then((r) => {
        if (!r.ok) throw new Error('Not found');
        return r.json();
      })
      .then((data: BuildWithDetails) => {
        setBuild(data);
        setBuildName(data.name);
        setSelectedParts(data.build_parts.map((bp) => bp.part));
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, [buildId]);

  const handleTogglePart = (part: Part) => {
    setSelectedParts((prev) => {
      const exists = prev.find((p) => p.id === part.id);
      if (exists) {
        return prev.filter((p) => p.id !== part.id);
      }
      const filtered = prev.filter((p) => p.category !== part.category);
      return [...filtered, part];
    });
  };

  const handleRemovePart = (part: Part) => {
    setSelectedParts((prev) => prev.filter((p) => p.id !== part.id));
  };

  const handleSave = async () => {
    if (!buildName.trim()) return;
    setSaving(true);

    const res = await fetch(`/api/builds/${buildId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: buildName.trim(),
        partIds: selectedParts.map((p) => p.id),
        builderId: getBuilderId(),
      }),
    });

    if (res.ok) {
      router.push(`/build/${buildId}`);
    } else {
      setSaving(false);
      const error = await res.json();
      alert(error.error || 'Failed to save. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="h-64 bg-gray-900 rounded-xl animate-pulse" />
      </div>
    );
  }

  if (!build) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <h1 className="text-2xl font-bold text-gray-100 mb-2">Build Not Found</h1>
        <p className="text-gray-400">This build may have been deleted.</p>
      </div>
    );
  }

  if (!isOwner(build.builder_id)) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <h1 className="text-2xl font-bold text-gray-100 mb-2">Not Authorized</h1>
        <p className="text-gray-400">You can only edit your own builds.</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-100">Edit Build</h1>
        <p className="text-gray-400 text-sm">
          {build.car.year} {build.car.make} {build.car.model}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <PartPicker
            car={build.car}
            selectedParts={selectedParts}
            onTogglePart={handleTogglePart}
          />
        </div>
        <div>
          <BuildSummary
            car={build.car}
            selectedParts={selectedParts}
            buildName={buildName}
            onBuildNameChange={setBuildName}
            onSave={handleSave}
            onRemovePart={handleRemovePart}
            saving={saving}
          />
        </div>
      </div>
    </div>
  );
}
