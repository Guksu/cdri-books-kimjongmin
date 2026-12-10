import { useCallback, useRef, useState, type FocusEvent, type FormEvent } from 'react';

import iconClose from '@/shared/assets/icon-close.svg';
import iconSearch from '@/shared/assets/icon-search.svg';
import { cn } from '@/shared/lib/cn';
import { useDismiss } from '@/shared/lib/useDismiss';
import { IconButton } from '@/shared/ui/IconButton';

import { useSearchHistoryStore } from '../model/searchHistoryStore';

interface SearchInputProps {
  defaultValue: string;
  onSearch: (keyword: string) => void;
}

export function SearchInput({ defaultValue, onSearch }: SearchInputProps) {
  const [value, setValue] = useState(defaultValue);
  const [focused, setFocused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const keywords = useSearchHistoryStore((state) => state.keywords);
  const addKeyword = useSearchHistoryStore((state) => state.add);
  const removeKeyword = useSearchHistoryStore((state) => state.remove);

  const historyOpen = focused && keywords.length > 0;

  const closeHistory = useCallback(() => setFocused(false), []);
  useDismiss(containerRef, closeHistory, focused);

  const submit = (keyword: string) => {
    const trimmed = keyword.trim();
    if (!trimmed) return;

    addKeyword(trimmed);
    setValue(trimmed);
    closeHistory();
    inputRef.current?.blur();
    onSearch(trimmed);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    submit(value);
  };

  const handleBlur = (event: FocusEvent) => {
    // 검색 기록 항목으로 포커스가 이동할 때는 닫지 않고 컨테이너 밖으로 벗어날 때만 닫음
    if (!containerRef.current?.contains(event.relatedTarget)) closeHistory();
  };

  return (
    <div ref={containerRef} onBlur={handleBlur} className="relative h-[50px] w-[480px] shrink-0">
      <div
        className={cn(
          'absolute inset-x-0 top-0 z-10 bg-light-gray',
          historyOpen ? 'rounded-3xl pb-4' : 'rounded-[25px]',
        )}
      >
        <form
          role="search"
          onSubmit={handleSubmit}
          className="flex h-[50px] items-center gap-[11px] px-2.5"
        >
          <img src={iconSearch} alt="" width={30} height={30} />
          <input
            ref={inputRef}
            type="text"
            enterKeyHint="search"
            autoComplete="off"
            aria-label="도서 검색어"
            placeholder="검색어를 입력하세요"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            onFocus={() => setFocused(true)}
            className="h-full min-w-0 flex-1 bg-transparent text-[16px] font-medium text-black outline-none placeholder:text-content-subtitle"
          />
        </form>
        {historyOpen && (
          <ul aria-label="검색 기록" className="mt-[7px]">
            {keywords.map((keyword) => (
              <li key={keyword} className="flex h-10 items-center pr-[25px] pl-[51px]">
                <button
                  type="button"
                  onClick={() => submit(keyword)}
                  className="min-w-0 flex-1 truncate text-left text-[16px] leading-6 font-medium text-content-subtitle hover:text-content-primary"
                >
                  {keyword}
                </button>
                <IconButton
                  icon={iconClose}
                  aria-label={`검색 기록 "${keyword}" 삭제`}
                  onClick={() => {
                    removeKeyword(keyword);
                    // 지운 버튼과 함께 포커스가 사라지지 않도록 입력창으로 이동
                    inputRef.current?.focus();
                  }}
                />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
