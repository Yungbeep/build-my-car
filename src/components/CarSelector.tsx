'use client';

import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { formatHp } from '@/lib/utils';
import type { Car } from '@/types';

interface CarSelectorProps {
  cars: Car[];
  onSelect: (car: Car) => void;
}

export default function CarSelector({ cars, onSelect }: CarSelectorProps) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-100 mb-2">Choose Your Car</h2>
      <p className="text-gray-400 mb-6">Select the base vehicle for your build.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cars.map((car) => (
          <Card key={car.id} hover onClick={() => onSelect(car)}>
            <div className="aspect-video bg-gray-800 relative flex items-center justify-center">
              <div className="text-gray-600">
                <svg className="w-20 h-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
                </svg>
              </div>
              <div className="absolute bottom-2 right-2">
                <Badge variant="accent">{formatHp(car.base_power)}</Badge>
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-gray-100 text-lg">
                {car.make} {car.model}
              </h3>
              <p className="text-sm text-gray-400">
                {car.year} &middot; {car.generation}
              </p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
