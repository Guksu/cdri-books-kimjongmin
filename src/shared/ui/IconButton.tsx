import type { ButtonHTMLAttributes } from 'react';

import { cn } from '@/shared/lib/cn';

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  'aria-label': string;
  icon: string;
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
