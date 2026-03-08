import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'accent' | 'success';
  className?: string;
}

export default function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold',
        variant === 'default' && 'bg-gray-800 text-gray-300',
        variant === 'accent' && 'bg-orange-600/20 text-orange-400',
        variant === 'success' && 'bg-green-600/20 text-green-400',
        className
      )}
    >
      {children}
    </span>
  );
}
