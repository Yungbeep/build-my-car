'use client';

import { cn } from '@/lib/utils';
import { PART_CATEGORIES } from '@/types';
import type { PartCategory } from '@/types';

interface CategoryTabsProps {
  activeCategory: PartCategory;
  onCategoryChange: (category: PartCategory) => void;
}

export default function CategoryTabs({ activeCategory, onCategoryChange }: CategoryTabsProps) {
  return (
    <div className="flex gap-1 overflow-x-auto pb-2 scrollbar-hide">
      {PART_CATEGORIES.map((cat) => (
        <button
          key={cat.value}
          onClick={() => onCategoryChange(cat.value)}
          className={cn(
            'px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors',
            activeCategory === cat.value
              ? 'bg-orange-600 text-white'
              : 'bg-gray-800 text-gray-400 hover:text-gray-100 hover:bg-gray-700'
          )}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
}
