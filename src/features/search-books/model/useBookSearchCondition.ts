import { useCallback, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router';

import type { BookSearchCondition } from '@/entities/book/api/bookSearchQuery';

import { useLastSearchStore } from './lastSearchStore';
import { parseSearchCondition, serializeSearchCondition } from './searchCondition';

export function useBookSearchCondition() {
  const [searchParams, setSearchParams] = useSearchParams();
  const remember = useLastSearchStore((state) => state.remember);

  const condition = useMemo(() => parseSearchCondition(searchParams), [searchParams]);

  useEffect(() => {
    remember(serializeSearchCondition(condition).toString());
  }, [condition, remember]);

  const search = useCallback(
    (next: BookSearchCondition) => setSearchParams(serializeSearchCondition(next)),
    [setSearchParams],
  );

  return { condition, search };
}
