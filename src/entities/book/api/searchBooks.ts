import { kakaoClient } from '@/shared/api/kakaoClient';
import { env } from '@/shared/config/env';

import type { Book, SearchTarget } from '../model/book';
import type { KakaoBookSearchResponse } from './kakaoBookDto';
import { toBook } from './toBook';

export interface SearchBooksParams {
  query: string;
  /** 지정하지 않으면 전체 필드에서 검색한다. */
  target?: SearchTarget | null;
  page: number;
  size: number;
  signal?: AbortSignal;
}

export interface BookSearchPage {
  books: Book[];
  totalCount: number;
  isEnd: boolean;
}

export async function searchBooks({
  query,
  target,
  page,
  size,
  signal,
}: SearchBooksParams): Promise<BookSearchPage> {
  if (!env.kakaoRestApiKey) {
    throw new Error('카카오 REST API 키가 설정되지 않았습니다. .env 파일을 확인해 주세요.');
  }

  const { data } = await kakaoClient.get<KakaoBookSearchResponse>('/v3/search/book', {
    params: { query, page, size, ...(target && { target }) },
    signal,
  });

  return {
    books: data.documents.map(toBook),
    totalCount: data.meta.total_count,
    isEnd: data.meta.is_end,
  };
}
