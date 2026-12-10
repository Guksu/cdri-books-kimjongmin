import { describe, expect, it } from 'vitest';

import { getSearchErrorMessage, MissingApiKeyError } from './searchBooks';

describe('getSearchErrorMessage', () => {
  it('API 키가 없으면 원인을 알려 준다', () => {
    expect(getSearchErrorMessage(new MissingApiKeyError())).toContain('API 키');
  });

  it('그 밖의 오류는 라이브러리 문구 대신 안내 문구를 보여 준다', () => {
    expect(getSearchErrorMessage(new Error('Network Error'))).toBe(
      '도서를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.',
    );
  });
});
