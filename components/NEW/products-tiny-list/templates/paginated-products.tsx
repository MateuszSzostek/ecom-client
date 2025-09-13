import { Product } from "@/types";
import { Pagination } from "../components/pagination";
import TinyProductCard from "../components/TinyProductCard/TinyProductCard";

const PRODUCT_LIMIT = 12;

/*
type PaginatedProductsParams = {
  limit: number;
  collection_id?: string[];
  category_id?: string[];
  id?: string[];
  order?: string;
}*/

export default async function PaginatedProducts({
  products,
}: {
  products: Product[];
}) {
  const totalPages = Math.ceil(45 / PRODUCT_LIMIT);

  return (
    <>
      <ul
        className="flex flex-nowrap items-stretch w-full gap-3 overflow-x-auto overflow-y-hidden products-scrollbar pb-4"
        data-testid="products-list"
      >
        {products.map((p) => (
          <li
            key={`tiny-${p.id}`}
            className="flex-none min-w-[160px] max-w-[160px]"
          >
            <TinyProductCard
              thumbnail={p.pictures[0]}
              title={p?.name}
              price={p?.price}
              handle={""}
            />
          </li>
        ))}
        {products.map((p) => (
          <li
            key={`tiny-${p.id}`}
            className="flex-none min-w-[160px] max-w-[160px]"
          >
            <TinyProductCard
              thumbnail={p.pictures[0]}
              title={p?.name}
              price={p?.price}
              handle={""}
            />
          </li>
        ))}
        {products.map((p) => (
          <li
            key={`tiny-${p.id}`}
            className="flex-none min-w-[160px] max-w-[160px]"
          >
            <TinyProductCard
              thumbnail={p.pictures[0]}
              title={p?.name}
              price={p?.price}
              handle={""}
            />
          </li>
        ))}
      </ul>

      {totalPages > 1 && (
        <Pagination
          data-testid="product-pagination"
          page={1}
          totalPages={totalPages}
        />
      )}
    </>
  );
}
