import { isAxiosError } from 'axios';

import { MissingApiKeyError } from '@/entities/book/api/searchBooks';

const MAX_RETRY_COUNT = 1;

// 다시 요청해도 결과가 같은 오류(키 누락, 4xx 응답)는 재시도하지 않고 바로 안내
export function shouldRetry(failureCount: number, error: unknown): boolean {
  if (error instanceof MissingApiKeyError) return false;
  const status = isAxiosError(error) ? error.response?.status : undefined;
  if (status !== undefined && status >= 400 && status < 500) return false;
  return failureCount < MAX_RETRY_COUNT;
}
