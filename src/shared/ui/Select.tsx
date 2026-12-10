import { useCallback, useRef, useState } from 'react';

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
  const close = useCallback(() => setOpen(false), []);
  useDismiss(containerRef, close, open);

  const selected = options.find((option) => option.value === value);
  const restOptions = options.filter((option) => option.value !== value);

  const handleSelect = (next: T) => {
    onChange(next);
    close();
  };

  return (
    <div ref={containerRef} className={cn('relative', className)}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={label}
        onClick={() => setOpen((prev) => !prev)}
        className="flex h-9 w-full items-center justify-between border-b border-divider pr-1 pl-2 text-[14px] font-bold text-content-primary"
      >
        {selected?.label}
        <img src={iconSelectArrow} alt="" width={20} height={20} />
      </button>
      {open && (
        <ul
          role="listbox"
          aria-label={label}
          className="absolute top-full left-0 z-10 mt-1.5 w-full bg-white shadow-dropdown"
        >
          {restOptions.map((option) => (
            <li key={option.value} role="option" aria-selected={false}>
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
