export const MAX_SEARCH_HISTORY = 8;

export function addSearchKeyword(history: string[], keyword: string): string[] {
  const trimmed = keyword.trim();
  if (!trimmed) return history;

  return [trimmed, ...history.filter((item) => item !== trimmed)].slice(0, MAX_SEARCH_HISTORY);
}

export function removeSearchKeyword(history: string[], keyword: string): string[] {
  return history.filter((item) => item !== keyword);
}
