import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { addSearchKeyword, removeSearchKeyword } from './searchHistory';

interface SearchHistoryState {
  /** 최근 검색어가 앞에 온다. */
  keywords: string[];
  add: (keyword: string) => void;
  remove: (keyword: string) => void;
}

/** 검색 기록. localStorage에 저장해 브라우저를 다시 열어도 유지된다. */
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
