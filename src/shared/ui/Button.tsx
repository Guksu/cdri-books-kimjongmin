import type { ButtonHTMLAttributes, Ref } from 'react';

import { buttonClassName, type ButtonStyleProps } from './buttonStyles';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  ButtonStyleProps & { ref?: Ref<HTMLButtonElement> };

export function Button({
  variant,
  size,
  fullWidth,
  className,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClassName({ variant, size, fullWidth, className })}
      {...props}
    />
  );
}
