import { kakaoClient } from '@/shared/api/kakaoClient';
import { env } from '@/shared/config/env';

import type { Book, SearchTarget } from '../model/book';
import type { KakaoBookSearchResponse } from './kakaoBookDto';
import { toBook } from './toBook';

export interface SearchBooksParams {
  query: string;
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

export class MissingApiKeyError extends Error {
  constructor() {
    super('카카오 REST API 키가 설정되지 않았습니다. .env 파일을 확인해 주세요.');
    this.name = 'MissingApiKeyError';
  }
}

// 설정 오류는 원인을 그대로 안내하고, 네트워크·라이브러리 오류는 공통 한글 문구로 치환
export function getSearchErrorMessage(error: unknown): string {
  if (error instanceof MissingApiKeyError) return error.message;
  return '도서를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.';
}

export async function searchBooks({
  query,
  target,
  page,
  size,
  signal,
}: SearchBooksParams): Promise<BookSearchPage> {
  if (!env.kakaoRestApiKey) {
    throw new MissingApiKeyError();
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
