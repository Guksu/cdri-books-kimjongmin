import { cn } from '@/shared/lib/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'outline';
export type ButtonSize = 'lg' | 'md' | 'sm';

export interface ButtonStyleProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** 부모 너비를 가득 채운다. */
  fullWidth?: boolean;
  className?: string;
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

/** Button과 LinkButton이 같은 모양을 쓰도록 클래스를 한 곳에서 만든다. */
export function buttonClassName({
  variant = 'primary',
  size = 'lg',
  fullWidth = false,
  className,
}: ButtonStyleProps) {
  return cn(
    'inline-flex shrink-0 items-center justify-center gap-[5px] rounded-lg whitespace-nowrap transition',
    'disabled:opacity-50',
    VARIANT_CLASS[variant],
    SIZE_CLASS[size],
    fullWidth && 'w-full',
    className,
  );
}
