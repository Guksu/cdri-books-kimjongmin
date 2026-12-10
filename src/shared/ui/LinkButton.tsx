import type { AnchorHTMLAttributes } from 'react';

import { buttonClassName, type ButtonStyleProps } from './buttonStyles';

type LinkButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> &
  ButtonStyleProps & {
    href: string;
    /** true면 새 탭에서 연다. */
    external?: boolean;
  };

/** 버튼 모양의 링크. 페이지 이동은 button이 아니라 a 요소로 표현한다. */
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
