import type { Book } from '@/entities/book/model/book';

export function isWished(items: Book[], bookId: string): boolean {
  return items.some((item) => item.id === bookId);
}

export function toggleWish(items: Book[], book: Book): Book[] {
  if (isWished(items, book.id)) return items.filter((item) => item.id !== book.id);
  return [book, ...items];
}
