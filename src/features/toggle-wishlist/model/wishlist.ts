import type { Book } from '@/entities/book/model/book';

export function isWished(items: Book[], bookId: string): boolean {
  return items.some((item) => item.id === bookId);
}

/**
 * 찜 상태를 뒤집는다.
 * 이미 찜한 책이면 빼고, 아니면 맨 앞에 넣는다(최근에 찜한 책이 위로).
 */
export function toggleWish(items: Book[], book: Book): Book[] {
  if (isWished(items, book.id)) return items.filter((item) => item.id !== book.id);
  return [book, ...items];
}
