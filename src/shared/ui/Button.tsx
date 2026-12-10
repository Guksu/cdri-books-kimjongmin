import type { ButtonHTMLAttributes } from 'react';

import { cn } from '@/shared/lib/cn';

type ButtonVariant = 'primary' | 'secondary' | 'outline';
type ButtonSize = 'lg' | 'md' | 'sm';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** 부모 너비를 가득 채운다. */
  fullWidth?: boolean;
}

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-white hover:brightness-95',
  secondary: 'bg-light-gray text-content-secondary hover:brightness-95',
  outline: 'border border-content-subtitle text-content-subtitle hover:bg-light-gray',
};

const SIZE_CLASS: Record<ButtonSize, string> = {
  lg: 'h-12 px-5 text-caption',
  md: 'h-9 px-2.5 text-[14px] leading-[22px] font-medium',
  sm: 'h-[35px] px-2.5 text-body2',
};

export function Button({
  variant = 'primary',
  size = 'lg',
  fullWidth = false,
  type = 'button',
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex shrink-0 items-center justify-center gap-[5px] rounded-lg whitespace-nowrap transition',
        'disabled:opacity-50',
        VARIANT_CLASS[variant],
        SIZE_CLASS[size],
        fullWidth && 'w-full',
        className,
      )}
      {...props}
    />
  );
}
