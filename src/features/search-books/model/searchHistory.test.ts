import { describe, expect, it } from 'vitest';

import { addSearchKeyword, MAX_SEARCH_HISTORY, removeSearchKeyword } from './searchHistory';

describe('addSearchKeyword', () => {
  it('새 검색어를 맨 앞에 넣는다', () => {
    expect(addSearchKeyword(['하루키'], '한강')).toEqual(['한강', '하루키']);
  });

  it('이미 있는 검색어는 중복 없이 맨 앞으로 옮긴다', () => {
    expect(addSearchKeyword(['한강', '하루키', '김영하'], '하루키')).toEqual([
      '하루키',
      '한강',
      '김영하',
    ]);
  });

  it('최대 개수를 넘으면 가장 오래된 검색어부터 버린다', () => {
    const full = Array.from({ length: MAX_SEARCH_HISTORY }, (_, index) => `검색어${index}`);
    const result = addSearchKeyword(full, '새 검색어');

    expect(result).toHaveLength(MAX_SEARCH_HISTORY);
    expect(result[0]).toBe('새 검색어');
    expect(result).not.toContain(`검색어${MAX_SEARCH_HISTORY - 1}`);
  });

  it('앞뒤 공백은 지우고, 빈 검색어는 저장하지 않는다', () => {
    expect(addSearchKeyword([], '  한강  ')).toEqual(['한강']);
    expect(addSearchKeyword(['한강'], '   ')).toEqual(['한강']);
  });
});

describe('removeSearchKeyword', () => {
  it('해당 검색어만 지운다', () => {
    expect(removeSearchKeyword(['한강', '하루키'], '한강')).toEqual(['하루키']);
  });
});
