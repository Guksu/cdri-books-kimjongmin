import { beforeEach, describe, expect, it } from 'vitest';

import type { Book } from '@/entities/book/model/book';

import { useWishlistStore } from './wishlistStore';

const book: Book = {
  id: '9788937434488',
  title: '노르웨이의 숲',
  authors: ['무라카미 하루키'],
  publisher: '민음사',
  contents: '',
  thumbnail: '',
  url: 'https://example.com/book',
  price: 15000,
  salePrice: 13500,
};

describe('useWishlistStore', () => {
  beforeEach(() => {
    localStorage.clear();
    useWishlistStore.setState({ items: [] });
  });

  it('toggle을 두 번 부르면 찜했다가 해제된다', () => {
    useWishlistStore.getState().toggle(book);
    expect(useWishlistStore.getState().items).toEqual([book]);

    useWishlistStore.getState().toggle(book);
    expect(useWishlistStore.getState().items).toEqual([]);
  });

  it('찜한 책 정보를 localStorage에 저장한다', () => {
    useWishlistStore.getState().toggle(book);

    const saved = JSON.parse(localStorage.getItem('cdri-books:wishlist') ?? '{}');
    expect(saved.state.items).toEqual([book]);
  });
});
