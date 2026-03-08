import { cn } from '@/lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}

export default function Card({ children, className, hover = false, onClick }: CardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'rounded-xl bg-gray-900 border border-gray-800 overflow-hidden',
        hover && 'transition-all duration-200 hover:scale-[1.02] hover:border-orange-600/50 hover:shadow-lg hover:shadow-orange-600/5 cursor-pointer',
        className
      )}
    >
      {children}
    </div>
  );
}
