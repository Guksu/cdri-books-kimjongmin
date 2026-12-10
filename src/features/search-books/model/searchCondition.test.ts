import { describe, expect, it } from 'vitest';

import { parseSearchCondition, serializeSearchCondition } from './searchCondition';

describe('parseSearchCondition', () => {
  it('target이 없으면 전체 검색으로 읽는다', () => {
    expect(parseSearchCondition(new URLSearchParams('query=하루키'))).toEqual({
      query: '하루키',
      target: null,
    });
  });

  it('target이 있으면 상세 검색으로 읽는다', () => {
    expect(parseSearchCondition(new URLSearchParams('query=민음사&target=publisher'))).toEqual({
      query: '민음사',
      target: 'publisher',
    });
  });

  it('허용하지 않는 target은 무시한다', () => {
    expect(parseSearchCondition(new URLSearchParams('query=하루키&target=isbn')).target).toBeNull();
  });

  it('검색어가 없으면 target도 버린다', () => {
    expect(parseSearchCondition(new URLSearchParams('target=title'))).toEqual({
      query: '',
      target: null,
    });
  });
});

describe('serializeSearchCondition', () => {
  it('전체 검색은 query만 남긴다', () => {
    expect(serializeSearchCondition({ query: '하루키', target: null }).toString()).toBe(
      new URLSearchParams({ query: '하루키' }).toString(),
    );
  });

  it('상세 검색은 query와 target을 함께 남긴다', () => {
    const params = serializeSearchCondition({ query: '한강', target: 'person' });

    expect(params.get('query')).toBe('한강');
    expect(params.get('target')).toBe('person');
  });

  it('빈 검색어는 아무것도 남기지 않는다', () => {
    expect(serializeSearchCondition({ query: '  ', target: 'title' }).toString()).toBe('');
  });
});
