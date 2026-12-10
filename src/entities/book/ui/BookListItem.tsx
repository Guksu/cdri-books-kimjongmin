import { memo, useId, useState, type ComponentType } from 'react';

import iconChevron from '@/shared/assets/icon-chevron.svg';
import { cn } from '@/shared/lib/cn';
import { Button } from '@/shared/ui/Button';
import { LinkButton } from '@/shared/ui/LinkButton';

import { formatPrice } from '../lib/formatPrice';
import type { Book } from '../model/book';
import { BookThumbnail } from './BookThumbnail';

/** 표지 위에 올리는 컴포넌트가 받는 props */
export interface BookOverlayProps {
  book: Book;
}

interface BookListItemProps {
  book: Book;
  /**
   * 표지 오른쪽 위에 올릴 컴포넌트(찜 버튼).
   * 책 엔티티가 찜 기능을 직접 알지 않도록 바깥에서 주입받는다.
   * 요소가 아니라 컴포넌트를 받으므로 참조가 고정되어 memo가 깨지지 않는다.
   */
  Overlay?: ComponentType<BookOverlayProps>;
}

/**
 * 책 한 권의 행. "상세보기"를 누르면 같은 자리에서 상세 정보로 펼쳐진다.
 * 펼침 상태를 행 안에 두어, 한 행을 여닫아도 다른 행은 다시 그려지지 않는다.
 */
function BookListItemBase({ book, Overlay }: BookListItemProps) {
  const [expanded, setExpanded] = useState(false);
  const detailId = useId();

  const authors = book.authors.join(', ');
  const overlay = Overlay && <Overlay book={book} />;

  const detailToggle = (
    <Button
      variant="secondary"
      className="w-[115px]"
      aria-expanded={expanded}
      aria-controls={detailId}
      onClick={() => setExpanded((prev) => !prev)}
    >
      상세보기
      <img
        src={iconChevron}
        alt=""
        width={8}
        height={14}
        className={cn(expanded ? '-rotate-90' : 'rotate-90')}
      />
    </Button>
  );

  if (!expanded) {
    return (
      <li className="flex h-[100px] items-center border-b border-divider pr-4 pl-12">
        <BookThumbnail src={book.thumbnail} title={book.title} size="sm" overlay={overlay} />
        <div className="ml-12 flex min-w-0 flex-1 items-center gap-4">
          <h3 className="truncate text-[18px] leading-[26px] font-bold">{book.title}</h3>
          <p className="max-w-[40%] shrink-0 truncate text-[14px] leading-[22px] font-medium text-content-secondary">
            {authors}
          </p>
        </div>
        <p className="ml-4 shrink-0 text-title3">{formatPrice(book.salePrice ?? book.price)}</p>
        <div className="ml-14 flex gap-2">
          <LinkButton href={book.url} external className="w-[115px]">
            구매하기
          </LinkButton>
          {detailToggle}
        </div>
      </li>
    );
  }

  return (
    <li
      id={detailId}
      className="flex min-h-[344px] gap-8 border-b border-divider pt-6 pr-4 pb-10 pl-[54px]"
    >
      <BookThumbnail src={book.thumbnail} title={book.title} size="lg" overlay={overlay} />
      <div className="w-[360px] shrink-0 pt-5">
        <div className="flex items-center gap-4">
          <h3 className="truncate text-[18px] leading-[26px] font-bold">{book.title}</h3>
          <p className="max-w-[40%] shrink-0 truncate text-[14px] leading-[22px] font-medium text-content-subtitle">
            {authors}
          </p>
        </div>
        <h4 className="mt-4 text-[14px] leading-[26px] font-bold">책 소개</h4>
        <p className="mt-3 text-[10px] leading-4 font-medium whitespace-pre-wrap">
          {book.contents || '등록된 책 소개가 없습니다.'}
        </p>
      </div>
      <div className="ml-auto flex w-[240px] shrink-0 flex-col items-end pt-0.5">
        {detailToggle}
        <dl className="mt-auto mb-7 flex flex-col gap-2 pr-1">
          <PriceRow label="원가" price={book.price} strikethrough={book.salePrice !== null} />
          {book.salePrice !== null && <PriceRow label="할인가" price={book.salePrice} />}
        </dl>
        <LinkButton href={book.url} external fullWidth>
          구매하기
        </LinkButton>
      </div>
    </li>
  );
}

/**
 * 목록이 길어져도 다음 묶음을 불러올 때 이미 그린 행은 다시 그리지 않도록 memo로 감싼다.
 * book과 Overlay 참조가 그대로면 건너뛴다(기본 얕은 비교).
 */
export const BookListItem = memo(BookListItemBase);

interface PriceRowProps {
  label: string;
  price: number;
  strikethrough?: boolean;
}

function PriceRow({ label, price, strikethrough = false }: PriceRowProps) {
  return (
    <div className="flex items-center justify-end gap-2">
      <dt className="text-[10px] leading-[22px] font-medium text-content-subtitle">{label}</dt>
      <dd
        className={cn(
          'text-[18px] leading-[26px]',
          strikethrough ? 'font-normal line-through' : 'font-bold',
        )}
      >
        {formatPrice(price)}
      </dd>
    </div>
  );
}
