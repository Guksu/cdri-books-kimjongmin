export const MAX_SEARCH_HISTORY = 8;

/**
 * 검색어를 기록 맨 앞에 넣는다.
 * 이미 있는 검색어는 중복 없이 맨 앞으로 옮기고, 최대 개수를 넘으면 오래된 것부터 버린다.
 */
export function addSearchKeyword(history: string[], keyword: string): string[] {
  const trimmed = keyword.trim();
  if (!trimmed) return history;

  return [trimmed, ...history.filter((item) => item !== trimmed)].slice(0, MAX_SEARCH_HISTORY);
}

export function removeSearchKeyword(history: string[], keyword: string): string[] {
  return history.filter((item) => item !== keyword);
}
