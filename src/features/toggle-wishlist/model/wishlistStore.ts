import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import type { Book } from '@/entities/book/model/book';

import { toggleWish } from './wishlist';

interface WishlistState {
  // 카카오 API에 단건/배치 조회가 없어 찜한 시점의 도서 정보를 함께 저장(최신순)
  items: Book[];
  toggle: (book: Book) => void;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set) => ({
      items: [],
      toggle: (book) => set((state) => ({ items: toggleWish(state.items, book) })),
    }),
    { name: 'cdri-books:wishlist', version: 1 },
  ),
);
