import { useState } from 'react';

import { BOOK_PAGE_SIZE } from '@/entities/book/api/bookSearchQuery';
import { BookList } from '@/entities/book/ui/BookList';
import { useWishlistStore } from '@/features/toggle-wishlist/model/wishlistStore';
import { WishlistToggleButton } from '@/features/toggle-wishlist/ui/WishlistToggleButton';
import { CountText } from '@/shared/ui/CountText';
import { EmptyState } from '@/shared/ui/EmptyState';
import { InfiniteScrollTrigger } from '@/shared/ui/InfiniteScrollTrigger';

export function WishlistPage() {
  /**
   * 화면에 들어온 시점의 찜 목록을 그대로 보여 준다.
   * 여기서 찜을 해제해도 행을 바로 지우지 않아, 잘못 눌렀을 때 다시 찜할 수 있다.
   * 해제한 책은 이 화면에 다시 들어올 때 목록에서 빠진다.
   */
  const [books] = useState(() => useWishlistStore.getState().items);
  // 건수는 실제로 찜한 수를 따른다.
  const wishedCount = useWishlistStore((state) => state.items.length);
  // 찜 목록은 이미 메모리에 있지만, 검색 목록과 같이 10개씩만 그려 DOM 크기를 줄인다.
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
