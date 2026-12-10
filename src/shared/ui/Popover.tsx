import { useCallback, useEffect, useRef, type ReactNode } from 'react';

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
 * 바깥을 누르거나 Escape를 누르면 닫히고, 닫히면 포커스가 트리거로 돌아간다.
 */
export function Popover({ open, onOpenChange, trigger, children, label, className }: PopoverProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(open);

  const close = useCallback(() => onOpenChange(false), [onOpenChange]);
  useDismiss(containerRef, close, open);

  useEffect(() => {
    const wasOpen = wasOpenRef.current;
    wasOpenRef.current = open;
    if (!wasOpen || open) return;

    // 패널 안에 있던 포커스는 패널이 사라지면 body로 떨어진다. 그때만 트리거로 돌려보낸다.
    // 바깥의 다른 요소를 눌러 닫은 경우에는 그 요소의 포커스를 빼앗지 않는다.
    if (document.activeElement === document.body) {
      triggerRef.current?.querySelector<HTMLElement>('button, a')?.focus();
    }
  }, [open]);

  return (
    <div ref={containerRef} className="relative inline-flex">
      <div ref={triggerRef} className="inline-flex">
        {trigger}
      </div>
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
