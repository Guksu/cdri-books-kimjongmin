import { useState } from 'react';

import { BookList } from '@/entities/book/ui/BookList';
import { useWishlistStore } from '@/features/toggle-wishlist/model/wishlistStore';
import { WishlistToggleButton } from '@/features/toggle-wishlist/ui/WishlistToggleButton';
import { CountText } from '@/shared/ui/CountText';
import { EmptyState } from '@/shared/ui/EmptyState';

export function WishlistPage() {
  // 진입 시점 목록을 고정해 찜 해제 시 행이 즉시 사라지지 않도록 함 (재진입 시 제거)
  const [books] = useState(() => useWishlistStore.getState().items);
  const wishedCount = useWishlistStore((state) => state.items.length);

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
          // 목록이 화면에 보이는 행만 그리므로(가상 스크롤) 전체를 한 번에 넘김
          <BookList books={books} Overlay={WishlistToggleButton} />
        )}
      </div>
    </>
  );
}
