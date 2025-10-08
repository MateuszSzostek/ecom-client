import { ProductCardType } from "./ProductCard";

export function mapProductsToCards(products: object[]): ProductCardType[] {
  return products.map((el) => ({
    thumbnail: el.pictures[0],
    title: el.name,
    metadata: { rate: 5 }, // domyślny rating
    price: el.price,
    handle: el.handle,
  }));
}
