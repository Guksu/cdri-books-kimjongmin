import { useState, type FormEvent } from 'react';

import type { BookSearchCondition } from '@/entities/book/api/bookSearchQuery';
import type { SearchTarget } from '@/entities/book/model/book';
import iconCloseSmall from '@/shared/assets/icon-close-small.svg';
import { Button } from '@/shared/ui/Button';
import { IconButton } from '@/shared/ui/IconButton';
import { Popover } from '@/shared/ui/Popover';
import { Select } from '@/shared/ui/Select';

import { SEARCH_TARGET_OPTIONS } from '../model/searchCondition';

interface DetailSearchPopoverProps {
  /** 현재 검색 조건. 상세 검색 중이면 그 값으로 폼을 채운다. */
  condition: BookSearchCondition;
  onSearch: (condition: BookSearchCondition) => void;
}

export function DetailSearchPopover({ condition, onSearch }: DetailSearchPopoverProps) {
  const [open, setOpen] = useState(false);

  return (
    <Popover
      open={open}
      onOpenChange={setOpen}
      label="상세 검색"
      className="w-[360px]"
      trigger={
        <Button
          variant="outline"
          size="sm"
          aria-haspopup="dialog"
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          상세검색
        </Button>
      }
    >
      {/* 열릴 때마다 새로 마운트되어 입력값이 현재 조건으로 초기화된다. */}
      <DetailSearchForm
        condition={condition}
        onClose={() => setOpen(false)}
        onSubmit={(next) => {
          onSearch(next);
          setOpen(false);
        }}
      />
    </Popover>
  );
}

interface DetailSearchFormProps {
  condition: BookSearchCondition;
  onSubmit: (condition: BookSearchCondition) => void;
  onClose: () => void;
}

function DetailSearchForm({ condition, onSubmit, onClose }: DetailSearchFormProps) {
  const [target, setTarget] = useState<SearchTarget>(condition.target ?? 'title');
  const [keyword, setKeyword] = useState(condition.target ? condition.query : '');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = keyword.trim();
    if (!trimmed) return;

    onSubmit({ query: trimmed, target });
  };

  return (
    <form onSubmit={handleSubmit} className="relative px-6 py-9">
      <IconButton
        icon={iconCloseSmall}
        size={12}
        aria-label="상세 검색 닫기"
        onClick={onClose}
        className="absolute top-2 right-2 size-5"
      />
      <div className="flex gap-1">
        <Select
          label="검색 조건"
          options={SEARCH_TARGET_OPTIONS}
          value={target}
          onChange={setTarget}
          className="w-[100px]"
        />
        <input
          autoFocus
          aria-label="상세 검색어"
          placeholder="검색어 입력"
          value={keyword}
          onChange={(event) => setKeyword(event.target.value)}
          className="h-9 min-w-0 flex-1 border-b border-primary px-[9px] text-[14px] leading-[22px] font-medium outline-none placeholder:text-content-subtitle"
        />
      </div>
      <Button type="submit" size="md" fullWidth className="mt-4">
        검색하기
      </Button>
    </form>
  );
}
