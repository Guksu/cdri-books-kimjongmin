import { Skeleton } from '@/shared/ui/Skeleton';

interface BookListSkeletonProps {
  count?: number;
}

/** 불러오는 동안 책 행과 같은 높이로 자리를 잡아 두는 뼈대 */
export function BookListSkeleton({ count = 10 }: BookListSkeletonProps) {
  return (
    <ul aria-busy aria-label="도서 목록을 불러오는 중">
      {Array.from({ length: count }, (_, index) => (
        <li key={index} className="flex h-[100px] items-center border-b border-divider pr-4 pl-12">
          <Skeleton className="h-[68px] w-12 rounded-none" />
          <Skeleton className="ml-12 h-[18px] w-[280px]" />
          <Skeleton className="ml-auto h-[18px] w-[72px]" />
          <Skeleton className="ml-14 h-12 w-[115px] rounded-lg" />
          <Skeleton className="ml-2 h-12 w-[115px] rounded-lg" />
        </li>
      ))}
    </ul>
  );
}
