import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import type { Book } from '@/entities/book/model/book';

import { toggleWish } from './wishlist';

interface WishlistState {
  /**
   * 찜한 책. 최근에 찜한 책이 앞에 온다.
   * id만이 아니라 책 정보 전체를 찜한 시점 그대로 저장해,
   * 찜 목록을 볼 때 API를 다시 부르지 않는다.
   */
  items: Book[];
  toggle: (book: Book) => void;
}

/** 찜 목록. localStorage에 저장해 브라우저를 다시 열어도 유지된다. */
export const useWishlistStore = create<WishlistState>()(
  persist(
    (set) => ({
      items: [],
      toggle: (book) => set((state) => ({ items: toggleWish(state.items, book) })),
    }),
    { name: 'cdri-books:wishlist', version: 1 },
  ),
);
