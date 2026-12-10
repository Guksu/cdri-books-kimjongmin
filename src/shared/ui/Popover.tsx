import { useCallback, useRef, type ReactNode } from 'react';

import { cn } from '@/shared/lib/cn';
import { useDismiss } from '@/shared/lib/useDismiss';

interface PopoverProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** 팝오버를 여닫는 요소. 열림 상태는 부모가 관리한다. */
  trigger: ReactNode;
  children: ReactNode;
  /** 팝오버 패널의 이름 */
  label: string;
  className?: string;
}

/**
 * 트리거 바로 아래 가운데에 뜨는 패널.
 * 바깥을 누르거나 Escape를 누르면 닫힌다.
 */
export function Popover({ open, onOpenChange, trigger, children, label, className }: PopoverProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const close = useCallback(() => onOpenChange(false), [onOpenChange]);
  useDismiss(containerRef, close, open);

  return (
    <div ref={containerRef} className="relative inline-flex">
      {trigger}
      {open && (
        <div
          role="dialog"
          aria-label={label}
          className={cn(
            'absolute top-full left-1/2 z-20 mt-[15px] -translate-x-1/2 rounded-lg bg-white shadow-popover',
            className,
          )}
        >
          {children}
        </div>
      )}
    </div>
  );
}
