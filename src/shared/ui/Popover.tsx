import { useCallback, useEffect, useRef, type FocusEvent, type ReactNode } from 'react';

import { cn } from '@/shared/lib/cn';
import { useDismiss } from '@/shared/lib/useDismiss';

interface PopoverProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  trigger: ReactNode;
  children: ReactNode;
  label: string;
  className?: string;
}

export function Popover({ open, onOpenChange, trigger, children, label, className }: PopoverProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(open);
  const closedByFocusMoveRef = useRef(false);

  const close = useCallback(() => onOpenChange(false), [onOpenChange]);
  useDismiss(containerRef, close, open);

  useEffect(() => {
    // 열림 -> 닫힘 전환 시에만 포커스 복귀 판단
    const wasOpen = wasOpenRef.current;
    wasOpenRef.current = open;
    if (!wasOpen || open) return;

    // 포커스가 이미 다른 요소로 옮겨 가는 중이면 가로채지 않음
    if (closedByFocusMoveRef.current) {
      closedByFocusMoveRef.current = false;
      return;
    }

    // 패널이 사라지며 내부 포커스가 body로 빠진 경우에만 트리거로 복귀
    // (바깥 요소를 클릭해 닫은 경우 해당 요소의 포커스를 유지)
    if (document.activeElement === document.body) {
      triggerRef.current?.querySelector<HTMLElement>('button, a')?.focus();
    }
  }, [open]);

  const handleBlur = (event: FocusEvent) => {
    // Tab 등으로 포커스가 바깥 요소로 옮겨 가면 닫음.
    // relatedTarget이 없는 경우(빈 곳 클릭, 패널 내부 요소 제거)는 pointerdown 처리에 맡김
    const next = event.relatedTarget;
    if (open && next instanceof Node && !containerRef.current?.contains(next)) {
      closedByFocusMoveRef.current = true;
      close();
    }
  };

  return (
    <div ref={containerRef} onBlur={handleBlur} className="relative inline-flex">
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
