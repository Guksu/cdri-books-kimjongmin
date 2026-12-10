import type { Book } from '../model/book';
import type { KakaoBookDocument } from './kakaoBookDto';

export function toBook(document: KakaoBookDocument): Book {
  const isbn = document.isbn.trim();
  const hasDiscount = document.sale_price > 0 && document.sale_price < document.price;

  return {
    // 응답에 고유 id가 없어 ISBN을 식별자로 사용하고, 비어 있으면 상세 URL로 대체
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
