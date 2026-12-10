import { useState } from 'react';

import { BOOK_PAGE_SIZE } from '@/entities/book/api/bookSearchQuery';
import { BookList } from '@/entities/book/ui/BookList';
import { useWishlistStore } from '@/features/toggle-wishlist/model/wishlistStore';
import { WishlistToggleButton } from '@/features/toggle-wishlist/ui/WishlistToggleButton';
import { CountText } from '@/shared/ui/CountText';
import { EmptyState } from '@/shared/ui/EmptyState';
import { InfiniteScrollTrigger } from '@/shared/ui/InfiniteScrollTrigger';

export function WishlistPage() {
  const items = useWishlistStore((state) => state.items);
  // 찜 목록은 이미 메모리에 있지만, 검색 목록과 같이 10개씩만 그려 DOM 크기를 줄인다.
  const [visibleCount, setVisibleCount] = useState(BOOK_PAGE_SIZE);

  const visibleItems = items.slice(0, visibleCount);
  const hasMore = visibleCount < items.length;

  return (
    <>
      <h2 className="text-title2 text-content-title">내가 찜한 책</h2>
      <div className="mt-5">
        <CountText label="찜한 책" count={items.length} />
      </div>
      <div className="mt-9">
        {items.length === 0 ? (
          <EmptyState message="찜한 책이 없습니다." className="mt-[120px]" />
        ) : (
          <>
            <BookList books={visibleItems} Overlay={WishlistToggleButton} />
            <InfiniteScrollTrigger
              onIntersect={() => setVisibleCount((count) => count + BOOK_PAGE_SIZE)}
              enabled={hasMore}
            />
          </>
        )}
      </div>
    </>
  );
}
