import { describe, expect, it } from 'vitest';

import type { Book } from '../model/book';
import { BOOK_MAX_PAGE, getNextBookPage, selectBookSearchResult } from './bookSearchQuery';
import type { BookSearchPage } from './searchBooks';

const createBook = (id: string): Book => ({
  id,
  title: `책 ${id}`,
  authors: [],
  publisher: '',
  contents: '',
  thumbnail: '',
  url: '',
  price: 10000,
  salePrice: null,
});

const createPage = (ids: string[], overrides: Partial<BookSearchPage> = {}): BookSearchPage => ({
  books: ids.map(createBook),
  totalCount: 21,
  isEnd: false,
  ...overrides,
});

describe('getNextBookPage', () => {
  it('다음 페이지가 있으면 페이지 번호를 1 올린다', () => {
    expect(getNextBookPage(createPage(['1']), 1)).toBe(2);
  });

  it('마지막 페이지면 더 요청하지 않는다', () => {
    expect(getNextBookPage(createPage(['1'], { isEnd: true }), 3)).toBeUndefined();
  });

  it('API가 허용하는 마지막 페이지에 닿으면 더 요청하지 않는다', () => {
    expect(getNextBookPage(createPage(['1']), BOOK_MAX_PAGE)).toBeUndefined();
  });
});

describe('selectBookSearchResult', () => {
  it('여러 페이지를 하나의 목록으로 편다', () => {
    const result = selectBookSearchResult({
      pages: [createPage(['1', '2']), createPage(['3'])],
      pageParams: [1, 2],
    });

    expect(result.books.map((book) => book.id)).toEqual(['1', '2', '3']);
    expect(result.totalCount).toBe(21);
  });

  it('페이지 사이에 겹친 책은 한 번만 남긴다', () => {
    const result = selectBookSearchResult({
      pages: [createPage(['1', '2']), createPage(['2', '3'])],
      pageParams: [1, 2],
    });

    expect(result.books.map((book) => book.id)).toEqual(['1', '2', '3']);
  });
});
