import type { ComponentType } from 'react';

import type { Book } from '../model/book';
import { BookListItem, type BookOverlayProps } from './BookListItem';

interface BookListProps {
  books: Book[];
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
