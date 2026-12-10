interface CountTextProps {
  label: string;
  count: number;
}

export function CountText({ label, count }: CountTextProps) {
  return (
    <p role="status" className="flex gap-4 text-[16px] leading-6 font-medium text-content-primary">
      <span>{label}</span>
      <span>
        총 <span className="text-primary">{count.toLocaleString('ko-KR')}</span>건
      </span>
    </p>
  );
}
