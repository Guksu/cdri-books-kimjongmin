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

// target 유무로 상세 검색과 전체 검색을 구분해 두 모드가 동시에 적용되지 않도록 함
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
