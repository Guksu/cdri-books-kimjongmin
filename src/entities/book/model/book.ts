/** 화면에서 쓰는 책 모델. 카카오 응답을 toBook으로 변환해 만든다. */
export interface Book {
  /** ISBN, 없으면 다음 책 상세 URL */
  id: string;
  title: string;
  authors: string[];
  publisher: string;
  /** 책 소개 */
  contents: string;
  /** 표지 이미지 URL. 없으면 빈 문자열 */
  thumbnail: string;
  /** 다음 책 상세 페이지 URL */
  url: string;
  /** 정가 */
  price: number;
  /** 할인가. 할인이 없으면 null */
  salePrice: number | null;
}

/** 상세 검색에서 고를 수 있는 검색 대상 (카카오 API의 target 값) */
export const SEARCH_TARGETS = ['title', 'person', 'publisher'] as const;
export type SearchTarget = (typeof SEARCH_TARGETS)[number];
