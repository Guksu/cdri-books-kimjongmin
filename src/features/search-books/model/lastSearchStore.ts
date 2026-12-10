import { create } from 'zustand';

interface LastSearchState {
  search: string;
  remember: (search: string) => void;
}

// 찜 목록 이동 후 "도서 검색" 메뉴로 돌아왔을 때 마지막 검색 쿼리를 복원하기 위한 메모리 상태
export const useLastSearchStore = create<LastSearchState>()((set) => ({
  search: '',
  remember: (search) => set({ search }),
}));
