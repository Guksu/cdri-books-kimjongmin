import { useCallback, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router';

import type { BookSearchCondition } from '@/entities/book/api/bookSearchQuery';

import { useLastSearchStore } from './lastSearchStore';
import { parseSearchCondition, serializeSearchCondition } from './searchCondition';

export function useBookSearchCondition() {
  const [searchParams, setSearchParams] = useSearchParams();
  const remember = useLastSearchStore((state) => state.remember);

  const condition = useMemo(() => parseSearchCondition(searchParams), [searchParams]);

  // 뒤로 가기·URL 직접 입력 등 search() 외 경로로 바뀐 조건도 함께 기억
  useEffect(() => {
    remember(serializeSearchCondition(condition).toString());
  }, [condition, remember]);

  const search = useCallback(
    (next: BookSearchCondition) => {
      const nextParams = serializeSearchCondition(next);
      // 같은 조건으로 다시 검색하면 브라우저 기록을 쌓지 않음(뒤로 가기가 헛돌지 않게)
      if (nextParams.toString() === serializeSearchCondition(condition).toString()) return;
      setSearchParams(nextParams);
    },
    [condition, setSearchParams],
  );

  return { condition, search };
}
