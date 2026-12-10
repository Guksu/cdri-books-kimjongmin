import { describe, expect, it } from 'vitest';

import { formatPrice } from './formatPrice';

describe('formatPrice', () => {
  it('천 단위 구분 기호와 "원"을 붙인다', () => {
    expect(formatPrice(13300)).toBe('13,300원');
  });

  it('가격이 0 이하면 "0원" 대신 가격 정보가 없다고 알려 준다', () => {
    expect(formatPrice(0)).toBe('가격 정보 없음');
    expect(formatPrice(-1)).toBe('가격 정보 없음');
  });
});
