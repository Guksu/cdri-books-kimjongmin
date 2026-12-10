import { useState } from 'react';

import { BOOK_PAGE_SIZE } from '@/entities/book/api/bookSearchQuery';
import { BookList } from '@/entities/book/ui/BookList';
import { useWishlistStore } from '@/features/toggle-wishlist/model/wishlistStore';
import { WishlistToggleButton } from '@/features/toggle-wishlist/ui/WishlistToggleButton';
import { CountText } from '@/shared/ui/CountText';
import { EmptyState } from '@/shared/ui/EmptyState';
import { InfiniteScrollTrigger } from '@/shared/ui/InfiniteScrollTrigger';

export function WishlistPage() {
  // 진입 시점 목록을 고정해 찜 해제 시 행이 즉시 사라지지 않도록 함 (재진입 시 제거)
  const [books] = useState(() => useWishlistStore.getState().items);
  const wishedCount = useWishlistStore((state) => state.items.length);
  // 로컬 데이터지만 목록이 길어질 때 초기 DOM 크기를 줄이기 위해 10개 단위로 점진 렌더링
  const [visibleCount, setVisibleCount] = useState(BOOK_PAGE_SIZE);

  const visibleBooks = books.slice(0, visibleCount);
  const hasMore = visibleCount < books.length;

  return (
    <>
      <h2 className="text-title2 text-content-title">내가 찜한 책</h2>
      <div className="mt-5">
        <CountText label="찜한 책" count={wishedCount} />
      </div>
      <div className="mt-9">
        {books.length === 0 ? (
          <EmptyState message="찜한 책이 없습니다." className="mt-[84px]" />
        ) : (
          <>
            <BookList books={visibleBooks} Overlay={WishlistToggleButton} />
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
