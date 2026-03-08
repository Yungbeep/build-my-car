'use client';

import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { formatCurrency, formatHp } from '@/lib/utils';
import type { Part, Car } from '@/types';

interface BuildSummaryProps {
  car: Car;
  selectedParts: Part[];
  buildName: string;
  onBuildNameChange: (name: string) => void;
  onSave: () => void;
  onRemovePart: (part: Part) => void;
  saving?: boolean;
}

export default function BuildSummary({
  car,
  selectedParts,
  buildName,
  onBuildNameChange,
  onSave,
  onRemovePart,
  saving = false,
}: BuildSummaryProps) {
  const totalCost = selectedParts.reduce((sum, p) => sum + Number(p.price), 0);
  const estimatedHp = car.base_power + selectedParts.reduce((sum, p) => sum + p.hp_gain, 0);

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 sticky top-4">
      <h3 className="font-bold text-gray-100 text-lg mb-4">Build Summary</h3>

      <input
        type="text"
        value={buildName}
        onChange={(e) => onBuildNameChange(e.target.value)}
        placeholder="Name your build..."
        className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-gray-100 text-sm placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 mb-4"
      />

      <div className="grid grid-cols-3 gap-2 mb-4">
        <div className="text-center p-2 bg-gray-800 rounded-lg">
          <p className="text-xs text-gray-400">Cost</p>
          <p className="font-bold text-orange-400 text-sm">{formatCurrency(totalCost)}</p>
        </div>
        <div className="text-center p-2 bg-gray-800 rounded-lg">
          <p className="text-xs text-gray-400">Power</p>
          <p className="font-bold text-orange-400 text-sm">{formatHp(estimatedHp)}</p>
        </div>
        <div className="text-center p-2 bg-gray-800 rounded-lg">
          <p className="text-xs text-gray-400">Parts</p>
          <p className="font-bold text-gray-100 text-sm">{selectedParts.length}</p>
        </div>
      </div>

      {selectedParts.length > 0 ? (
        <div className="space-y-2 mb-4 max-h-64 overflow-y-auto">
          {selectedParts.map((part) => (
            <div
              key={part.id}
              className="flex items-center justify-between p-2 bg-gray-800 rounded-lg text-sm"
            >
              <div className="min-w-0 flex-1">
                <p className="text-gray-100 truncate">{part.name}</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-orange-400 text-xs">{formatCurrency(Number(part.price))}</span>
                  {part.hp_gain > 0 && (
                    <Badge variant="accent">+{part.hp_gain} HP</Badge>
                  )}
                </div>
              </div>
              <button
                onClick={() => onRemovePart(part)}
                className="text-gray-500 hover:text-red-400 ml-2 shrink-0"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500 text-sm text-center py-4 mb-4">
          No parts added yet. Browse categories to add parts.
        </p>
      )}

      <Button
        className="w-full"
        size="lg"
        onClick={onSave}
        disabled={!buildName.trim() || saving}
      >
        {saving ? 'Saving...' : 'Save Build'}
      </Button>
    </div>
  );
}
