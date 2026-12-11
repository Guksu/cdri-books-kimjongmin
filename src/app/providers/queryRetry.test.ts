import { AxiosError, type AxiosResponse } from 'axios';
import { describe, expect, it } from 'vitest';

import { MissingApiKeyError } from '@/entities/book/api/searchBooks';

import { shouldRetry } from './queryRetry';

function httpError(status: number) {
  return new AxiosError('error', undefined, undefined, undefined, { status } as AxiosResponse);
}

describe('shouldRetry', () => {
  it('API 키 누락은 재시도하지 않는다', () => {
    expect(shouldRetry(0, new MissingApiKeyError())).toBe(false);
  });

  it('4xx 응답은 재시도하지 않는다', () => {
    expect(shouldRetry(0, httpError(401))).toBe(false);
    expect(shouldRetry(0, httpError(429))).toBe(false);
  });

  it('5xx 응답과 네트워크 오류는 한 번만 재시도한다', () => {
    expect(shouldRetry(0, httpError(500))).toBe(true);
    expect(shouldRetry(0, new AxiosError('Network Error'))).toBe(true);
    expect(shouldRetry(1, httpError(500))).toBe(false);
  });
});
