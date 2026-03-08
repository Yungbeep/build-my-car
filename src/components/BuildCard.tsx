import Link from 'next/link';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { formatCurrency, formatHp, calculateBuildStats } from '@/lib/utils';
import type { BuildWithDetails } from '@/types';

interface BuildCardProps {
  build: BuildWithDetails;
}

export default function BuildCard({ build }: BuildCardProps) {
  const stats = calculateBuildStats(build);

  return (
    <Link href={`/build/${build.id}`}>
      <Card hover>
        <div className="aspect-video bg-gray-800 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center text-gray-600">
            <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
            </svg>
          </div>
          <div className="absolute bottom-2 right-2">
            <Badge variant="accent">{formatHp(stats.estimatedHp)}</Badge>
          </div>
        </div>
        <div className="p-4">
          <h3 className="font-bold text-gray-100 truncate">{build.name}</h3>
          <p className="text-sm text-gray-400 mt-1">
            {build.car.year} {build.car.make} {build.car.model}
          </p>
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-800">
            <span className="text-sm font-semibold text-orange-400">
              {formatCurrency(stats.totalCost)}
            </span>
            <span className="text-xs text-gray-500">
              {stats.partsCount} part{stats.partsCount !== 1 ? 's' : ''}
            </span>
          </div>
        </div>
      </Card>
    </Link>
  );
}
