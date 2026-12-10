export interface Book {
  // ISBN이 없으면 상세 페이지 URL로 대체
  id: string;
  title: string;
  authors: string[];
  publisher: string;
  contents: string;
  thumbnail: string;
  url: string;
  price: number;
  // 할인이 없으면 null
  salePrice: number | null;
}

export const SEARCH_TARGETS = ['title', 'person', 'publisher'] as const;
export type SearchTarget = (typeof SEARCH_TARGETS)[number];
