import { describe, expect, it } from 'vitest';

import type { KakaoBookDocument } from './kakaoBookDto';
import { toBook } from './toBook';

const document: KakaoBookDocument = {
  title: '노르웨이의 숲',
  contents: '책 소개',
  url: 'https://search.daum.net/search?w=bookpage&bookId=1',
  isbn: '8937434482 9788937434488',
  datetime: '2017-08-07T00:00:00.000+09:00',
  authors: ['무라카미 하루키'],
  publisher: '민음사',
  translators: ['양억관'],
  price: 15000,
  sale_price: 13500,
  thumbnail: 'https://example.com/cover.jpg',
  status: '정상판매',
};

describe('toBook', () => {
  it('ISBN을 id로 쓴다', () => {
    expect(toBook(document).id).toBe('8937434482 9788937434488');
  });

  it('ISBN이 비어 있으면 상세 URL을 id로 쓴다', () => {
    expect(toBook({ ...document, isbn: ' ' }).id).toBe(document.url);
  });

  it('할인가가 정가보다 싸면 salePrice로 둔다', () => {
    expect(toBook(document).salePrice).toBe(13500);
  });

  it.each([
    ['할인가가 없을 때(-1)', -1],
    ['할인가가 0일 때', 0],
    ['할인가가 정가와 같을 때', 15000],
    ['할인가가 정가보다 비쌀 때', 16000],
  ])('%s salePrice는 null이다', (_, salePrice) => {
    expect(toBook({ ...document, sale_price: salePrice }).salePrice).toBeNull();
  });
});
