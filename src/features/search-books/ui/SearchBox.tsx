import type { BookSearchCondition } from '@/entities/book/api/bookSearchQuery';

import { DetailSearchPopover } from './DetailSearchPopover';
import { SearchInput } from './SearchInput';

interface SearchBoxProps {
  condition: BookSearchCondition;
  onSearch: (condition: BookSearchCondition) => void;
}

export function SearchBox({ condition, onSearch }: SearchBoxProps) {
  const generalQuery = condition.target ? '' : condition.query;

  return (
    <section aria-labelledby="search-box-title" className="w-[568px]">
      <h2 id="search-box-title" className="text-title2 text-content-title">
        도서 검색
      </h2>
      <div className="mt-[29px] flex items-center gap-4">
        {/* 검색 조건이 바뀔 때마다 다시 마운트해 입력값 동기화.
            target까지 key에 넣어, 상세 검색으로 전환할 때 입력만 해 둔 글자도 비움 */}
        <SearchInput
          key={`${condition.target ?? ''}:${condition.query}`}
          defaultValue={generalQuery}
          onSearch={(keyword) => onSearch({ query: keyword, target: null })}
        />
        <DetailSearchPopover condition={condition} onSearch={onSearch} />
      </div>
    </section>
  );
}
