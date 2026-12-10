import type { ButtonHTMLAttributes } from 'react';

import { cn } from '@/shared/lib/cn';

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** 아이콘만 있는 버튼이라 이름을 반드시 받는다. */
  'aria-label': string;
  icon: string;
  /** 아이콘 한 변의 길이(px) */
  size?: number;
}

export function IconButton({
  icon,
  size = 24,
  type = 'button',
  className,
  ...props
}: IconButtonProps) {
  return (
    <button
      type={type}
      className={cn('inline-flex shrink-0 items-center justify-center', className)}
      {...props}
    >
      <img src={icon} alt="" width={size} height={size} />
    </button>
  );
}
