import type { InfiniteData } from '@tanstack/react-query';

import type { Book, SearchTarget } from '../model/book';
import type { BookSearchPage } from './searchBooks';

export const BOOK_PAGE_SIZE = 10;
// 카카오 책 검색 API 최대 페이지 제한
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

export function getNextBookPage(lastPage: BookSearchPage, lastPageParam: number) {
  if (lastPage.isEnd || lastPageParam >= BOOK_MAX_PAGE) return undefined;
  return lastPageParam + 1;
}

export interface BookSearchResult {
  books: Book[];
  totalCount: number;
}

// 페이지 경계에서 같은 도서가 중복 응답될 수 있어 id 기준으로 중복 제거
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
