import type { BookSearchCondition } from '@/entities/book/api/bookSearchQuery';

import { DetailSearchPopover } from './DetailSearchPopover';
import { SearchInput } from './SearchInput';

interface SearchBoxProps {
  condition: BookSearchCondition;
  onSearch: (condition: BookSearchCondition) => void;
}

/**
 * 전체 검색 입력창과 상세 검색 팝업을 묶은 검색 영역.
 * 상세 검색 중에는 전체 검색어를 비우고, 전체 검색을 하면 상세 조건(target)을 버린다.
 */
export function SearchBox({ condition, onSearch }: SearchBoxProps) {
  const generalQuery = condition.target ? '' : condition.query;

  return (
    <section aria-labelledby="search-box-title" className="w-[568px]">
      <h2 id="search-box-title" className="text-title2 text-content-title">
        도서 검색
      </h2>
      <div className="mt-7 flex items-center gap-4">
        {/* key로 URL의 검색어가 바뀔 때(뒤로 가기, 상세 검색 등) 입력값을 다시 맞춘다. */}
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
