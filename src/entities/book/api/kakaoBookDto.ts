/** 카카오 책 검색 API 응답 형식 (GET /v3/search/book) */
export interface KakaoBookDocument {
  title: string;
  contents: string;
  url: string;
  /** "ISBN10 ISBN13" 형태. 한쪽만 있거나 비어 있을 수 있다. */
  isbn: string;
  datetime: string;
  authors: string[];
  publisher: string;
  translators: string[];
  price: number;
  /** 할인가. 없으면 -1 */
  sale_price: number;
  thumbnail: string;
  status: string;
}

export interface KakaoBookSearchResponse {
  meta: {
    total_count: number;
    pageable_count: number;
    is_end: boolean;
  };
  documents: KakaoBookDocument[];
}
