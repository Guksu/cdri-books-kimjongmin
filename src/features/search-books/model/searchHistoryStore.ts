import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { addSearchKeyword, removeSearchKeyword } from './searchHistory';

interface SearchHistoryState {
  keywords: string[];
  add: (keyword: string) => void;
  remove: (keyword: string) => void;
}

export const useSearchHistoryStore = create<SearchHistoryState>()(
  persist(
    (set) => ({
      keywords: [],
      add: (keyword) => set((state) => ({ keywords: addSearchKeyword(state.keywords, keyword) })),
      remove: (keyword) =>
        set((state) => ({ keywords: removeSearchKeyword(state.keywords, keyword) })),
    }),
    { name: 'cdri-books:search-history', version: 1 },
  ),
);
