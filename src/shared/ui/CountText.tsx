interface CountTextProps {
  label: string;
  count: number;
}

/** "도서 검색 결과  총 21건" 형태의 건수 표시 */
export function CountText({ label, count }: CountTextProps) {
  return (
    <p className="flex gap-4 text-[16px] leading-6 font-medium text-content-primary">
      <span>{label}</span>
      <span>
        총 <span className="text-primary">{count.toLocaleString('ko-KR')}</span>건
      </span>
    </p>
  );
}
