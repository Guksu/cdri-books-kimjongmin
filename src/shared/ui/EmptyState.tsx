import iconBook from '@/shared/assets/icon-book.png';
import { cn } from '@/shared/lib/cn';

interface EmptyStateProps {
  message: string;
  className?: string;
}

export function EmptyState({ message, className }: EmptyStateProps) {
  return (
    <div className={cn('flex flex-col items-center gap-6', className)}>
      <img src={iconBook} alt="" width={80} height={80} />
      <p className="text-caption text-content-secondary">{message}</p>
    </div>
  );
}
