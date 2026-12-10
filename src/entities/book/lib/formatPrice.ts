// 카카오 응답에서 가격이 0 이하면 가격 정보가 없는 책(비매품 등)
export function formatPrice(price: number): string {
  if (price <= 0) return '가격 정보 없음';
  return `${price.toLocaleString('ko-KR')}원`;
}
