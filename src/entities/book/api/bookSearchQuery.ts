import type { InfiniteData } from '@tanstack/react-query';

import type { Book, SearchTarget } from '../model/book';
import type { BookSearchPage } from './searchBooks';

/** 한 번에 불러오는 책 수 */
export const BOOK_PAGE_SIZE = 10;
/** 카카오 API가 허용하는 마지막 페이지 번호 */
export const BOOK_MAX_PAGE = 50;

export interface BookSearchCondition {
  query: string;
  target: SearchTarget | null;
}

export const bookQueryKeys = {
  all: ['books'] as const,
  search: ({ query, target }: BookSearchCondition) =>
    [...bookQueryKeys.all, 'search', { query, target }] as const,
};

/** 마지막 페이지이거나 API 상한에 닿으면 더 요청하지 않는다. */
export function getNextBookPage(lastPage: BookSearchPage, lastPageParam: number) {
  if (lastPage.isEnd || lastPageParam >= BOOK_MAX_PAGE) return undefined;
  return lastPageParam + 1;
}

export interface BookSearchResult {
  books: Book[];
  totalCount: number;
}

/**
 * 페이지 묶음을 하나의 목록으로 편다.
 * 카카오 응답은 페이지 사이에 같은 책이 겹쳐 올 수 있어 id 기준으로 중복을 뺀다.
 */
export function selectBookSearchResult(data: InfiniteData<BookSearchPage>): BookSearchResult {
  const seen = new Set<string>();
  const books: Book[] = [];

  for (const page of data.pages) {
    for (const book of page.books) {
      if (seen.has(book.id)) continue;
      seen.add(book.id);
      books.push(book);
    }
  }

  return { books, totalCount: data.pages[0]?.totalCount ?? 0 };
}
