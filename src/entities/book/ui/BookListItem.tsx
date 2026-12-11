import { memo, useEffect, useRef, type ComponentType } from 'react';

import iconChevron from '@/shared/assets/icon-chevron.svg';
import { cn } from '@/shared/lib/cn';
import { Button } from '@/shared/ui/Button';
import { LinkButton } from '@/shared/ui/LinkButton';

import { formatPrice } from '../lib/formatPrice';
import type { Book } from '../model/book';
import { BookThumbnail } from './BookThumbnail';

export interface BookOverlayProps {
  book: Book;
}

interface BookListItemProps {
  book: Book;
  // ReactNode 대신 컴포넌트 타입을 받아 참조를 고정(memo 무효화 방지)
  Overlay?: ComponentType<BookOverlayProps>;
  // 가상 스크롤로 행이 화면 밖에서 사라져도 유지되도록 펼침 상태는 목록이 보관
  expanded: boolean;
  onToggle: (bookId: string) => void;
}

function BookListItemBase({ book, Overlay, expanded, onToggle }: BookListItemProps) {
  const toggleRef = useRef<HTMLButtonElement>(null);
  const toggledByUserRef = useRef(false);

  // 접힘·펼침은 서로 다른 레이아웃이라 토글 버튼이 새로 만들어진다.
  // 버튼을 눌러 전환한 경우 새 버튼으로 포커스를 돌려보낸다.
  useEffect(() => {
    if (!toggledByUserRef.current) return;
    toggledByUserRef.current = false;
    toggleRef.current?.focus();
  }, [expanded]);

  const authors = book.authors.join(', ');
  const overlay = Overlay && <Overlay book={book} />;

  const detailToggle = (
    <Button
      variant="secondary"
      className="w-[115px]"
      ref={toggleRef}
      aria-expanded={expanded}
      onClick={() => {
        toggledByUserRef.current = true;
        onToggle(book.id);
      }}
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
      <div className="flex h-[100px] items-center border-b border-divider pr-4 pl-12">
        <BookThumbnail src={book.thumbnail} title={book.title} size="sm" overlay={overlay} />
        <div className="ml-12 flex min-w-0 flex-1 items-center gap-4">
          <h3 title={book.title} className="truncate text-[18px] leading-[26px] font-bold">
            {book.title}
          </h3>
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
      </div>
    );
  }

  return (
    <div className="flex min-h-[344px] gap-8 border-b border-divider pt-6 pr-4 pb-10 pl-[54px]">
      <BookThumbnail src={book.thumbnail} title={book.title} size="lg" overlay={overlay} />
      <div className="w-[360px] shrink-0 pt-5">
        {/* 펼친 상태에서는 제목을 자르지 않고 줄바꿈해 끝까지 보여 줌 */}
        <div className="flex flex-wrap items-baseline gap-x-4">
          <h3 className="text-[18px] leading-[26px] font-bold break-keep">{book.title}</h3>
          <p className="max-w-full truncate text-[14px] leading-[22px] font-medium text-content-subtitle">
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
    </div>
  );
}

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
