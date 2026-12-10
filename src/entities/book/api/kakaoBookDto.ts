// GET /v3/search/book 응답 타입
export interface KakaoBookDocument {
  title: string;
  contents: string;
  url: string;
  // "ISBN10 ISBN13" 형식. 한쪽만 있거나 빈 문자열일 수 있음
  isbn: string;
  datetime: string;
  authors: string[];
  publisher: string;
  translators: string[];
  price: number;
  // 할인가 미제공 시 -1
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
