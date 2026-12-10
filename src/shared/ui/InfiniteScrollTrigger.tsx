import { useIntersectionObserver } from '@/shared/lib/useIntersectionObserver';

interface InfiniteScrollTriggerProps {
  onIntersect: () => void;
  /** 더 불러올 것이 없거나 불러오는 중이면 false로 꺼 둔다. */
  enabled: boolean;
}

/** 목록 끝에 두는 보이지 않는 감시 요소. 화면에 닿으면 다음 묶음을 요청한다. */
export function InfiniteScrollTrigger({ onIntersect, enabled }: InfiniteScrollTriggerProps) {
  const ref = useIntersectionObserver<HTMLDivElement>(onIntersect, { enabled });
  return <div ref={ref} aria-hidden className="h-px" />;
}
