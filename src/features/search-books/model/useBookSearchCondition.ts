import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router';

import type { BookSearchCondition } from '@/entities/book/api/bookSearchQuery';

import { parseSearchCondition, serializeSearchCondition } from './searchCondition';

/** URL을 검색 조건의 단일 출처로 삼는다. 새로고침·뒤로 가기·링크 공유에서 검색이 유지된다. */
export function useBookSearchCondition() {
  const [searchParams, setSearchParams] = useSearchParams();

  const condition = useMemo(() => parseSearchCondition(searchParams), [searchParams]);

  const search = useCallback(
    (next: BookSearchCondition) => setSearchParams(serializeSearchCondition(next)),
    [setSearchParams],
  );

  return { condition, search };
}
