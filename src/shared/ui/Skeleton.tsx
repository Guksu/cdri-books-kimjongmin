import { cn } from '@/shared/lib/cn';

// 문단(p) 안에도 넣을 수 있도록 span으로 렌더링
export function Skeleton({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        'block animate-pulse rounded bg-light-gray motion-reduce:animate-none',
        className,
      )}
    />
  );
}
