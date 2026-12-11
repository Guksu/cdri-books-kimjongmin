import { useWindowVirtualizer } from '@tanstack/react-virtual';
import { useCallback, useLayoutEffect, useRef, useState, type ComponentType } from 'react';

import type { Book } from '../model/book';
import { BookListItem, type BookOverlayProps } from './BookListItem';

// 접힌 행 높이. 펼친 행은 렌더링 후 실제 높이를 측정해 보정
const COLLAPSED_ROW_HEIGHT = 100;
// 화면 밖 위아래로 미리 그려 둘 행 수
const OVERSCAN = 5;

interface BookListProps {
  books: Book[];
  Overlay?: ComponentType<BookOverlayProps>;
}

export function BookList({ books, Overlay }: BookListProps) {
  const listRef = useRef<HTMLUListElement>(null);
  // 문서 최상단에서 목록까지의 거리. 창 스크롤 위치를 목록 기준 좌표로 바꾸는 데 사용
  const [scrollMargin, setScrollMargin] = useState(0);
  // 화면 밖으로 나간 행은 DOM에서 사라지므로 펼침 상태를 행이 아닌 목록에서 보관
  const [expandedIds, setExpandedIds] = useState<ReadonlySet<string>>(() => new Set());

  useLayoutEffect(() => {
    const list = listRef.current;
    if (list) setScrollMargin(list.getBoundingClientRect().top + window.scrollY);
  }, []);

  const virtualizer = useWindowVirtualizer({
    count: books.length,
    estimateSize: () => COLLAPSED_ROW_HEIGHT,
    getItemKey: (index) => books[index]?.id ?? index,
    overscan: OVERSCAN,
    scrollMargin,
  });

  const toggleExpanded = useCallback((bookId: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (!next.delete(bookId)) next.add(bookId);
      return next;
    });
  }, []);

  return (
    <ul ref={listRef} className="relative" style={{ height: virtualizer.getTotalSize() }}>
      {virtualizer.getVirtualItems().map((row) => {
        const book = books[row.index];
        if (!book) return null;

        return (
          <li
            key={row.key}
            ref={virtualizer.measureElement}
            data-index={row.index}
            // 일부 행만 DOM에 있으므로 전체 중 몇 번째인지 보조 기술에 전달
            aria-setsize={books.length}
            aria-posinset={row.index + 1}
            className="absolute inset-x-0 top-0"
            style={{ transform: `translateY(${row.start - scrollMargin}px)` }}
          >
            <BookListItem
              book={book}
              Overlay={Overlay}
              expanded={expandedIds.has(book.id)}
              onToggle={toggleExpanded}
            />
          </li>
        );
      })}
    </ul>
  );
}
