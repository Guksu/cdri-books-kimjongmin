import type { AnchorHTMLAttributes } from 'react';

import { buttonClassName, type ButtonStyleProps } from './buttonStyles';

type LinkButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> &
  ButtonStyleProps & {
    href: string;
    external?: boolean;
  };

export function LinkButton({
  variant,
  size,
  fullWidth,
  className,
  external = false,
  ...props
}: LinkButtonProps) {
  return (
    <a
      className={buttonClassName({ variant, size, fullWidth, className })}
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
      {...props}
    />
  );
}
