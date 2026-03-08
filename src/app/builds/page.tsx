'use client';

import { useState, useEffect } from 'react';
import BuildCard from '@/components/BuildCard';
import type { BuildWithDetails, Car } from '@/types';

type SortOption = 'recent' | 'hp' | 'cost' | 'parts';

export default function BrowseBuildsPage() {
  const [builds, setBuilds] = useState<BuildWithDetails[]>([]);
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCarId, setSelectedCarId] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortOption>('recent');

  useEffect(() => {
    Promise.all([
      fetch('/api/builds').then((r) => r.json()),
      fetch('/api/cars').then((r) => r.json()),
    ]).then(([buildsData, carsData]) => {
      setBuilds(buildsData);
      setCars(carsData);
      setLoading(false);
    });
  }, []);

  let filtered = builds;
  if (selectedCarId !== 'all') {
    filtered = filtered.filter((b) => b.car_id === selectedCarId);
  }

  // Sort
  const sorted = [...filtered].sort((a, b) => {
    const aParts = a.build_parts.map((bp) => bp.part);
    const bParts = b.build_parts.map((bp) => bp.part);

    switch (sortBy) {
      case 'hp': {
        const aHp = a.car.base_power + aParts.reduce((s, p) => s + p.hp_gain, 0);
        const bHp = b.car.base_power + bParts.reduce((s, p) => s + p.hp_gain, 0);
        return bHp - aHp;
      }
      case 'cost': {
        const aCost = aParts.reduce((s, p) => s + Number(p.price), 0);
        const bCost = bParts.reduce((s, p) => s + Number(p.price), 0);
        return aCost - bCost;
      }
      case 'parts':
        return bParts.length - aParts.length;
      default:
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    }
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-100 mb-6">Browse Builds</h1>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-8">
        <select
          value={selectedCarId}
          onChange={(e) => setSelectedCarId(e.target.value)}
          className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-100 focus:outline-none focus:ring-2 focus:ring-orange-500"
        >
          <option value="all">All Cars</option>
          {cars.map((car) => (
            <option key={car.id} value={car.id}>
              {car.year} {car.make} {car.model}
            </option>
          ))}
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as SortOption)}
          className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-100 focus:outline-none focus:ring-2 focus:ring-orange-500"
        >
          <option value="recent">Most Recent</option>
          <option value="hp">Highest HP</option>
          <option value="cost">Lowest Cost</option>
          <option value="parts">Most Parts</option>
        </select>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-64 bg-gray-900 rounded-xl animate-pulse" />
          ))}
        </div>
      ) : sorted.length === 0 ? (
        <p className="text-gray-500 text-center py-12">
          No builds found. Be the first to create one!
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {sorted.map((build) => (
            <BuildCard key={build.id} build={build} />
          ))}
        </div>
      )}
    </div>
  );
}
