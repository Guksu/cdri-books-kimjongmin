import { useIntersectionObserver } from '@/shared/lib/useIntersectionObserver';

interface InfiniteScrollTriggerProps {
  onIntersect: () => void;
  enabled: boolean;
}

export function InfiniteScrollTrigger({ onIntersect, enabled }: InfiniteScrollTriggerProps) {
  const ref = useIntersectionObserver<HTMLDivElement>(onIntersect, { enabled });
  return <div ref={ref} aria-hidden className="h-px" />;
}
