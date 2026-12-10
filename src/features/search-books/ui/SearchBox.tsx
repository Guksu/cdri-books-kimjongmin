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
        {/* URL 검색어가 외부에서 바뀔 때(뒤로 가기, 상세 검색 전환 등) 입력값 동기화 */}
        <SearchInput
          key={generalQuery}
          defaultValue={generalQuery}
          onSearch={(keyword) => onSearch({ query: keyword, target: null })}
        />
        <DetailSearchPopover condition={condition} onSearch={onSearch} />
      </div>
    </section>
  );
}
