import type { ReactNode } from 'react';

import { cn } from '@/shared/lib/cn';

interface BookThumbnailProps {
  src: string;
  title: string;
  size: 'sm' | 'lg';
  /** 표지 오른쪽 위에 올리는 요소(찜 버튼 등) */
  overlay?: ReactNode;
}

const SIZE = {
  sm: { width: 48, height: 68, box: 'h-[68px] w-12', overlay: 'top-0 right-0 size-4' },
  lg: { width: 210, height: 280, box: 'h-[280px] w-[210px]', overlay: 'top-2 right-2 size-6' },
} as const;

/** 책 표지. 크기를 고정해 이미지가 늦게 떠도 레이아웃이 밀리지 않게 한다. */
export function BookThumbnail({ src, title, size, overlay }: BookThumbnailProps) {
  const { width, height, box, overlay: overlayClass } = SIZE[size];

  return (
    <div className={cn('relative shrink-0 bg-light-gray', box)}>
      {src && (
        <img
          src={src}
          alt={`${title} 표지`}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
          className="size-full object-cover"
        />
      )}
      {overlay && <div className={cn('absolute', overlayClass)}>{overlay}</div>}
    </div>
  );
}
