import { useEffect, useRef } from 'react';

interface Options {
  /** false면 관찰하지 않는다. */
  enabled?: boolean;
  /** 화면에 닿기 전에 미리 호출하도록 관찰 영역을 넓힌다. */
  rootMargin?: string;
}

/**
 * 반환한 ref가 붙은 요소가 화면에 들어오면 onIntersect를 호출한다.
 * 콜백은 ref에 보관해, 콜백이 바뀌어도 관찰자를 다시 만들지 않는다.
 */
export function useIntersectionObserver<T extends Element>(
  onIntersect: () => void,
  { enabled = true, rootMargin = '200px' }: Options = {},
) {
  const targetRef = useRef<T | null>(null);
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
