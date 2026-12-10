import { useInfiniteQuery } from '@tanstack/react-query';

import {
  BOOK_PAGE_SIZE,
  bookQueryKeys,
  getNextBookPage,
  selectBookSearchResult,
  type BookSearchCondition,
} from './bookSearchQuery';
import { searchBooks } from './searchBooks';

/** 검색 조건에 맞는 책을 10개씩 이어 불러온다. 검색어가 비어 있으면 요청하지 않는다. */
export function useBookSearchQuery({ query, target }: BookSearchCondition) {
  return useInfiniteQuery({
    queryKey: bookQueryKeys.search({ query, target }),
    queryFn: ({ pageParam, signal }) =>
      searchBooks({ query, target, page: pageParam, size: BOOK_PAGE_SIZE, signal }),
    initialPageParam: 1,
    getNextPageParam: (lastPage, _allPages, lastPageParam) =>
      getNextBookPage(lastPage, lastPageParam),
    select: selectBookSearchResult,
    enabled: query.length > 0,
  });
}
