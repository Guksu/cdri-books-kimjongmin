import { getSearchErrorMessage } from '@/entities/book/api/searchBooks';
import { useBookSearchQuery } from '@/entities/book/api/useBookSearchQuery';
import { BookList } from '@/entities/book/ui/BookList';
import { BookListSkeleton } from '@/entities/book/ui/BookListSkeleton';
import { useBookSearchCondition } from '@/features/search-books/model/useBookSearchCondition';
import { SearchBox } from '@/features/search-books/ui/SearchBox';
import { WishlistToggleButton } from '@/features/toggle-wishlist/ui/WishlistToggleButton';
import { CountText } from '@/shared/ui/CountText';
import { EmptyState } from '@/shared/ui/EmptyState';
import { ErrorState } from '@/shared/ui/ErrorState';
import { InfiniteScrollTrigger } from '@/shared/ui/InfiniteScrollTrigger';

export function SearchPage() {
  const { condition, search } = useBookSearchCondition();
  const {
    data,
    error,
    isPending,
    isError,
    isFetchingNextPage,
    isFetchNextPageError,
    hasNextPage,
    fetchNextPage,
    refetch,
  } = useBookSearchQuery(condition);

  const hasQuery = condition.query.length > 0;
  const books = data?.books ?? [];
  const isLoading = hasQuery && isPending;
  // 검색 전에는 0건, 요청이 실패해 건수를 알 수 없으면 null(건수 미표시)
  const totalCount = hasQuery ? (data?.totalCount ?? null) : 0;

  const renderResult = () => {
    if (!hasQuery) return <EmptyState message="검색된 결과가 없습니다." className="mt-[84px]" />;
    if (isLoading) return <BookListSkeleton />;
    // 첫 페이지 실패만 전체 에러로 표시하고, 추가 페이지 실패는 목록 하단에서 별도 처리
    if (isError && books.length === 0) {
      return (
        <ErrorState
          message={getSearchErrorMessage(error)}
          onRetry={() => refetch()}
          className="mt-[84px]"
        />
      );
    }
    if (books.length === 0) {
      return <EmptyState message="검색된 결과가 없습니다." className="mt-[84px]" />;
    }

    return (
      <>
        <BookList books={books} Overlay={WishlistToggleButton} />
        {isFetchingNextPage && <BookListSkeleton count={3} />}
        {isFetchNextPageError && (
          <ErrorState
            message="다음 목록을 불러오지 못했습니다."
            onRetry={() => fetchNextPage()}
            className="mt-8"
          />
        )}
        {/* 추가 페이지 실패 시에는 재시도 버튼을 누르기 전까지 자동 재요청 중단 */}
        <InfiniteScrollTrigger
          onIntersect={() => fetchNextPage()}
          enabled={hasNextPage && !isFetchingNextPage && !isFetchNextPageError}
        />
      </>
    );
  };

  return (
    <>
      <SearchBox condition={condition} onSearch={search} />
      <div className="mt-6">
        <CountText label="도서 검색 결과" count={totalCount} loading={isLoading} />
      </div>
      <div className="mt-9">{renderResult()}</div>
    </>
  );
}
