import { SEARCH_TARGETS, type SearchTarget } from '@/entities/book/model/book';
import type { BookSearchCondition } from '@/entities/book/api/bookSearchQuery';

const QUERY_PARAM = 'query';
const TARGET_PARAM = 'target';

export const SEARCH_TARGET_OPTIONS = [
  { value: 'title', label: '제목' },
  { value: 'person', label: '저자명' },
  { value: 'publisher', label: '출판사' },
] as const satisfies readonly { value: SearchTarget; label: string }[];

function isSearchTarget(value: string | null): value is SearchTarget {
  return SEARCH_TARGETS.includes(value as SearchTarget);
}

/**
 * URL 쿼리스트링을 검색 조건으로 읽는다.
 * target이 있으면 상세 검색, 없으면 전체 검색이다. 둘을 한 조건으로 표현해
 * "전체 검색과 상세 검색은 동시에 진행할 수 없다"는 규칙이 구조적으로 지켜진다.
 */
export function parseSearchCondition(params: URLSearchParams): BookSearchCondition {
  const query = params.get(QUERY_PARAM)?.trim() ?? '';
  const target = params.get(TARGET_PARAM);

  return { query, target: query && isSearchTarget(target) ? target : null };
}

export function serializeSearchCondition({ query, target }: BookSearchCondition): URLSearchParams {
  const params = new URLSearchParams();
  const trimmed = query.trim();

  if (trimmed) {
    params.set(QUERY_PARAM, trimmed);
    if (target) params.set(TARGET_PARAM, target);
  }
  return params;
}
