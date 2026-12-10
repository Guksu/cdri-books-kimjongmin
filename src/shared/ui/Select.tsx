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
  /** 스크린 리더용 이름 */
  label: string;
  className?: string;
}

/**
 * 밑줄형 셀렉트. 디자인대로 펼친 목록에는 현재 선택한 값을 뺀 나머지만 보여 준다.
 * 키보드: 트리거에서 Enter·Space·↓로 열고, ↑↓로 옮기고, Enter로 고르고, Escape로 닫는다.
 */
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
  const restOptions = options.filter((option) => option.value !== value);

  const optionButtons = () =>
    Array.from(listRef.current?.querySelectorAll<HTMLButtonElement>('button') ?? []);

  const handleSelect = (next: T) => {
    onChange(next);
    close();
    triggerRef.current?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape' && open) {
      // 이 셀렉트만 닫는다. 바깥(팝오버 등)의 Escape 처리까지 가지 않게 막는다.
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

    const buttons = optionButtons();
    const current = buttons.indexOf(document.activeElement as HTMLButtonElement);
    const step = event.key === 'ArrowDown' ? 1 : -1;
    const next = current === -1 ? (step === 1 ? 0 : buttons.length - 1) : current + step;
    buttons[(next + buttons.length) % buttons.length]?.focus();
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
