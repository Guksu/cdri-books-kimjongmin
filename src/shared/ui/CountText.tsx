import { Skeleton } from './Skeleton';

interface CountTextProps {
  label: string;
  /** 건수를 알 수 없으면(요청 실패 등) null. 이때는 건수 부분을 표시하지 않음 */
  count: number | null;
  /** 건수를 불러오는 중이면 숫자 자리에 스켈레톤을 표시 */
  loading?: boolean;
}

export function CountText({ label, count, loading = false }: CountTextProps) {
  return (
    <p
      role="status"
      aria-busy={loading}
      className="flex gap-4 text-[16px] leading-6 font-medium text-content-primary"
    >
      <span>{label}</span>
      {loading ? (
        // 확정되지 않은 "0건"이 잠깐 보이거나 읽히지 않도록 숫자 대신 자리만 잡아 둠
        <span className="flex items-center gap-1">
          총 <Skeleton className="h-4 w-8" />건
        </span>
      ) : (
        count !== null && (
          <span>
            총 <span className="text-primary">{count.toLocaleString('ko-KR')}</span>건
          </span>
        )
      )}
    </p>
  );
}
