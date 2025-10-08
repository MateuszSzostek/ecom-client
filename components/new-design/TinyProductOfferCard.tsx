import Link from "next/link";
import Image from "next/image";

export type ProductCardType = {
  thumbnail: string;
  title: string;
  metadata?: {
    rate: number;
  };
  price: number;
  handle: string;
  discount?: string;
};

export default function TinyProductOfferCard({
  product,
}: {
  product: ProductCardType;
}) {
  return (
    <Link href={`/product/${product.handle}`}>
      <div className="border border-gray-200 p-1 pb-3 hover:shadow-md transition-shadow duration-300 flex items-center h-full">
        <div className="flex-1 flex flex-col justify-center p-3">
          <h3 className="text-xs text-gray-800 mb-3">{product.title}</h3>
          <div className="text-xs text-gray-500">from</div>
          <div className="text-sm text-gray-500">{product.price} PLN</div>
          {product.discount && (
            <div className="text-xs font-bold bg-red-100 text-red-500 rounded-xl py-1 px-2 mt-1 w-max">
              {product.discount}
            </div>
          )}
        </div>

        {/* Right side: Image */}
        <div className="w-24 flex-shrink-0 self-end pr-3 pb-2">
          <Image
            width={80}
            height={80}
            src={product.thumbnail}
            alt={product.title}
            className="object-cover rounded"
          />
        </div>
      </div>
    </Link>
  );
}
