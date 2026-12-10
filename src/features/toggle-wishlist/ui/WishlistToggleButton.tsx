import type { Book } from '@/entities/book/model/book';
import iconLikeFill from '@/shared/assets/icon-like-fill.svg';
import iconLikeLine from '@/shared/assets/icon-like-line.svg';

import { isWished } from '../model/wishlist';
import { useWishlistStore } from '../model/wishlistStore';

interface WishlistToggleButtonProps {
  book: Book;
}

/**
 * 하트 모양 찜 버튼. 크기는 부모가 정한다(목록 16px, 상세 24px).
 * 이 책의 찜 여부(boolean)만 구독하므로, 다른 책을 찜해도 이 버튼은 다시 그려지지 않는다.
 */
export function WishlistToggleButton({ book }: WishlistToggleButtonProps) {
  const wished = useWishlistStore((state) => isWished(state.items, book.id));
  const toggle = useWishlistStore((state) => state.toggle);

  return (
    <button
      type="button"
      aria-pressed={wished}
      aria-label={`${book.title} 찜하기`}
      onClick={() => toggle(book)}
      className="block size-full"
    >
      <img src={wished ? iconLikeFill : iconLikeLine} alt="" className="size-full" />
    </button>
  );
}
