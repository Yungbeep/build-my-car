'use client';

import { useState, useEffect } from 'react';
import CategoryTabs from '@/components/CategoryTabs';
import PartCard from '@/components/PartCard';
import type { Part, PartCategory, Car } from '@/types';

interface PartPickerProps {
  car: Car;
  selectedParts: Part[];
  onTogglePart: (part: Part) => void;
}

export default function PartPicker({ car, selectedParts, onTogglePart }: PartPickerProps) {
  const [activeCategory, setActiveCategory] = useState<PartCategory>('TURBO');
  const [allParts, setAllParts] = useState<Part[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchParts() {
      setLoading(true);
      const res = await fetch(`/api/parts?carId=${car.id}`);
      if (res.ok) {
        const data = await res.json();
        setAllParts(data);
      }
      setLoading(false);
    }
    fetchParts();
  }, [car.id]);

  const filteredParts = allParts.filter((p) => p.category === activeCategory);
  const selectedIds = new Set(selectedParts.map((p) => p.id));
  const selectedCategoryPart = selectedParts.find((p) => p.category === activeCategory);

  return (
    <div>
      <h2 className="text-xl font-bold text-gray-100 mb-1">Add Parts</h2>
      <p className="text-gray-400 text-sm mb-4">
        Compatible parts for your {car.year} {car.make} {car.model}
      </p>

      <CategoryTabs activeCategory={activeCategory} onCategoryChange={setActiveCategory} />

      <div className="mt-4">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-32 bg-gray-800 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : filteredParts.length === 0 ? (
          <p className="text-gray-500 text-center py-8">
            No compatible parts in this category.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {filteredParts.map((part) => (
              <PartCard
                key={part.id}
                part={part}
                isSelected={selectedIds.has(part.id)}
                onToggle={onTogglePart}
                disabled={!!selectedCategoryPart && !selectedIds.has(part.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
