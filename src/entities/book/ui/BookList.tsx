import type { ComponentType } from 'react';

import type { Book } from '../model/book';
import { BookListItem, type BookOverlayProps } from './BookListItem';

interface BookListProps {
  books: Book[];
  /** 각 책 표지 위에 올릴 컴포넌트(찜 버튼) */
  Overlay?: ComponentType<BookOverlayProps>;
}

export function BookList({ books, Overlay }: BookListProps) {
  return (
    <ul>
      {books.map((book) => (
        <BookListItem key={book.id} book={book} Overlay={Overlay} />
      ))}
    </ul>
  );
}
