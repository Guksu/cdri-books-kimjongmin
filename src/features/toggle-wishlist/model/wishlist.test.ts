import { describe, expect, it } from 'vitest';

import type { Book } from '@/entities/book/model/book';

import { isWished, toggleWish } from './wishlist';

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

describe('toggleWish', () => {
  it('찜하지 않은 책은 맨 앞에 넣는다', () => {
    const result = toggleWish([createBook('1')], createBook('2'));

    expect(result.map((book) => book.id)).toEqual(['2', '1']);
  });

  it('이미 찜한 책은 목록에서 뺀다', () => {
    const result = toggleWish([createBook('1'), createBook('2')], createBook('1'));

    expect(result.map((book) => book.id)).toEqual(['2']);
  });

  it('원본 배열을 바꾸지 않는다', () => {
    const items = [createBook('1')];
    toggleWish(items, createBook('2'));

    expect(items).toHaveLength(1);
  });
});

describe('isWished', () => {
  it('id로 찜 여부를 알려 준다', () => {
    const items = [createBook('1')];

    expect(isWished(items, '1')).toBe(true);
    expect(isWished(items, '2')).toBe(false);
  });
});
