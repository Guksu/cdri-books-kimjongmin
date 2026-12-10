import type { Book } from '../model/book';
import type { KakaoBookDocument } from './kakaoBookDto';

/**
 * 카카오 응답 문서를 화면 모델로 바꾼다.
 * - id: 응답에 고유 id가 없어 ISBN을 쓰고, ISBN이 비어 있으면 상세 URL로 대체한다.
 * - salePrice: 할인가가 없거나(-1) 정가보다 싸지 않으면 할인이 없는 것으로 본다.
 */
export function toBook(document: KakaoBookDocument): Book {
  const isbn = document.isbn.trim();
  const hasDiscount = document.sale_price > 0 && document.sale_price < document.price;

  return {
    id: isbn || document.url,
    title: document.title,
    authors: document.authors,
    publisher: document.publisher,
    contents: document.contents,
    thumbnail: document.thumbnail,
    url: document.url,
    price: document.price,
    salePrice: hasDiscount ? document.sale_price : null,
  };
}
