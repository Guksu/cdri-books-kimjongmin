import { useEffect, useRef } from 'react';

interface Options {
  enabled?: boolean;
  rootMargin?: string;
}

export function useIntersectionObserver<T extends Element>(
  onIntersect: () => void,
  { enabled = true, rootMargin = '200px' }: Options = {},
) {
  const targetRef = useRef<T | null>(null);
  // 콜백 참조 변경으로 IntersectionObserver가 재생성되지 않도록 ref에 보관
  const callbackRef = useRef(onIntersect);

  useEffect(() => {
    callbackRef.current = onIntersect;
  }, [onIntersect]);

  useEffect(() => {
    const target = targetRef.current;
    if (!enabled || !target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          callbackRef.current();
        }
      },
      { rootMargin },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [enabled, rootMargin]);

  return targetRef;
}
