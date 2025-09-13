import { Product } from "@/types";
import TinyProductCard from "../components/TinyProductCard/TinyProductCard";
// products-scrollbar
const ProductsTinyListTemplate = ({ products }: { products: Product[] }) => {
  return (
    <ul
      className="flex flex-nowrap items-stretch w-full gap-3 overflow-x-auto overflow-y-hidden pb-4"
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
            price={Number(p?.price)}
            handle={p?.handle}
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
            price={Number(p?.price)}
            handle={p?.handle}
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
            price={Number(p?.price)}
            handle={p?.handle}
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
            price={Number(p?.price)}
            handle={p?.handle}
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
            price={Number(p?.price)}
            handle={p?.handle}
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
            price={Number(p?.price)}
            handle={p?.handle}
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
            price={Number(p?.price)}
            handle={p?.handle}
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
            price={Number(p?.price)}
            handle={p?.handle}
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
            price={Number(p?.price)}
            handle={p?.handle}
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
            price={Number(p?.price)}
            handle={p?.handle}
          />
        </li>
      ))}
    </ul>
  );
};

export default ProductsTinyListTemplate;
