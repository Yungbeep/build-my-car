'use client';

import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { formatCurrency } from '@/lib/utils';
import type { Part } from '@/types';

interface PartCardProps {
  part: Part;
  isSelected: boolean;
  onToggle: (part: Part) => void;
  disabled?: boolean;
}

export default function PartCard({ part, isSelected, onToggle, disabled }: PartCardProps) {
  return (
    <Card className={isSelected ? 'ring-2 ring-orange-600 border-orange-600' : ''}>
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <h4 className="font-semibold text-gray-100 text-sm">{part.name}</h4>
            <p className="text-xs text-gray-400 mt-0.5">{part.brand}</p>
          </div>
          {part.hp_gain > 0 && (
            <Badge variant="accent">+{part.hp_gain} HP</Badge>
          )}
        </div>
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-800">
          <span className="font-semibold text-orange-400 text-sm">
            {formatCurrency(Number(part.price))}
          </span>
          <Button
            size="sm"
            variant={isSelected ? 'danger' : 'secondary'}
            onClick={() => onToggle(part)}
            disabled={disabled && !isSelected}
          >
            {isSelected ? 'Remove' : 'Add'}
          </Button>
        </div>
      </div>
    </Card>
  );
}
