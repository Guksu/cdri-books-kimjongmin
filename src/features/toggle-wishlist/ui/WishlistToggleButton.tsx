import type { Book } from '@/entities/book/model/book';
import iconLikeFill from '@/shared/assets/icon-like-fill.svg';
import iconLikeLine from '@/shared/assets/icon-like-line.svg';

import { isWished } from '../model/wishlist';
import { useWishlistStore } from '../model/wishlistStore';

interface WishlistToggleButtonProps {
  book: Book;
}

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
