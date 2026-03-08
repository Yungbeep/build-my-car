'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import CarSelector from '@/components/CarSelector';
import PartPicker from '@/components/PartPicker';
import BuildSummary from '@/components/BuildSummary';
import { getBuilderId } from '@/lib/builder';
import type { Car, Part } from '@/types';

export default function NewBuildPage() {
  const router = useRouter();
  const [step, setStep] = useState<'car' | 'parts'>('car');
  const [cars, setCars] = useState<Car[]>([]);
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const [selectedParts, setSelectedParts] = useState<Part[]>([]);
  const [buildName, setBuildName] = useState('');
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/cars')
      .then((r) => r.json())
      .then((data) => {
        setCars(data);
        setLoading(false);
      });
  }, []);

  const handleSelectCar = (car: Car) => {
    setSelectedCar(car);
    setSelectedParts([]);
    setStep('parts');
  };

  const handleTogglePart = (part: Part) => {
    setSelectedParts((prev) => {
      const exists = prev.find((p) => p.id === part.id);
      if (exists) {
        return prev.filter((p) => p.id !== part.id);
      }
      // Remove any existing part in the same category (one per category)
      const filtered = prev.filter((p) => p.category !== part.category);
      return [...filtered, part];
    });
  };

  const handleRemovePart = (part: Part) => {
    setSelectedParts((prev) => prev.filter((p) => p.id !== part.id));
  };

  const handleSave = async () => {
    if (!selectedCar || !buildName.trim()) return;
    setSaving(true);

    const res = await fetch('/api/builds', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: buildName.trim(),
        carId: selectedCar.id,
        builderId: getBuilderId(),
        partIds: selectedParts.map((p) => p.id),
      }),
    });

    if (res.ok) {
      const build = await res.json();
      router.push(`/build/${build.id}`);
    } else {
      setSaving(false);
      alert('Failed to save build. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-64 bg-gray-900 rounded-xl animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Step indicator */}
      <div className="flex items-center gap-3 mb-8">
        <button
          onClick={() => setStep('car')}
          className={`text-sm font-medium px-3 py-1 rounded-lg transition-colors ${
            step === 'car'
              ? 'bg-orange-600 text-white'
              : 'bg-gray-800 text-gray-400 hover:text-gray-100'
          }`}
        >
          1. Choose Car
        </button>
        <div className="w-8 h-px bg-gray-700" />
        <button
          disabled={!selectedCar}
          onClick={() => setStep('parts')}
          className={`text-sm font-medium px-3 py-1 rounded-lg transition-colors ${
            step === 'parts'
              ? 'bg-orange-600 text-white'
              : 'bg-gray-800 text-gray-400 hover:text-gray-100'
          } disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          2. Add Parts
        </button>
      </div>

      {step === 'car' && <CarSelector cars={cars} onSelect={handleSelectCar} />}

      {step === 'parts' && selectedCar && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <PartPicker
              car={selectedCar}
              selectedParts={selectedParts}
              onTogglePart={handleTogglePart}
            />
          </div>
          <div>
            <BuildSummary
              car={selectedCar}
              selectedParts={selectedParts}
              buildName={buildName}
              onBuildNameChange={setBuildName}
              onSave={handleSave}
              onRemovePart={handleRemovePart}
              saving={saving}
            />
          </div>
        </div>
      )}
    </div>
  );
}
