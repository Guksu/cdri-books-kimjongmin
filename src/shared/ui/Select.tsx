import { useCallback, useId, useRef, useState, type KeyboardEvent } from 'react';

import iconSelectArrow from '@/shared/assets/icon-select-arrow.svg';
import { cn } from '@/shared/lib/cn';
import { useDismiss } from '@/shared/lib/useDismiss';

export interface SelectOption<T extends string> {
  value: T;
  label: string;
}

interface SelectProps<T extends string> {
  options: readonly SelectOption<T>[];
  value: T;
  onChange: (value: T) => void;
  label: string;
  className?: string;
}

export function Select<T extends string>({
  options,
  value,
  onChange,
  label,
  className,
}: SelectProps<T>) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const listId = useId();

  const close = useCallback(() => setOpen(false), []);
  useDismiss(containerRef, close, open);

  const selected = options.find((option) => option.value === value);
  // 디자인 시안에 맞춰 현재 선택된 옵션은 드롭다운 목록에서 제외
  const restOptions = options.filter((option) => option.value !== value);

  const moveFocus = (direction: 1 | -1) => {
    const buttons = Array.from(
      listRef.current?.querySelectorAll<HTMLButtonElement>('button') ?? [],
    );
    if (buttons.length === 0) return;

    const currentIndex = buttons.indexOf(document.activeElement as HTMLButtonElement);
    if (currentIndex === -1) {
      const edgeIndex = direction === 1 ? 0 : buttons.length - 1;
      buttons[edgeIndex]?.focus();
      return;
    }

    const nextIndex = (currentIndex + direction + buttons.length) % buttons.length;
    buttons[nextIndex]?.focus();
  };

  const handleSelect = (next: T) => {
    onChange(next);
    close();
    triggerRef.current?.focus();
  };

  // 키보드 조작: 방향키로 열기·옵션 순환, Escape로 현재 셀렉트만 닫기
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape' && open) {
      // 바깥 오버레이(Popover 등)의 useDismiss까지 Escape가 전파되지 않도록 차단
      event.preventDefault();
      close();
      triggerRef.current?.focus();
      return;
    }

    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;

    event.preventDefault();
    if (!open) {
      setOpen(true);
      return;
    }

    moveFocus(event.key === 'ArrowDown' ? 1 : -1);
  };

  return (
    <div ref={containerRef} onKeyDown={handleKeyDown} className={cn('relative', className)}>
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-label={`${label}: ${selected?.label ?? ''}`}
        onClick={() => setOpen((prev) => !prev)}
        className="flex h-9 w-full items-center justify-between border-b border-divider pr-1 pl-2 text-[14px] font-bold text-content-primary"
      >
        {selected?.label}
        <img src={iconSelectArrow} alt="" width={20} height={20} />
      </button>
      {open && (
        <ul
          ref={listRef}
          id={listId}
          aria-label={label}
          className="absolute top-full left-0 z-10 mt-1.5 w-full bg-white shadow-dropdown"
        >
          {restOptions.map((option) => (
            <li key={option.value}>
              <button
                type="button"
                onClick={() => handleSelect(option.value)}
                className="h-[30px] w-full px-2 text-left text-[14px] leading-[22px] font-medium text-content-subtitle hover:bg-light-gray"
              >
                {option.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
