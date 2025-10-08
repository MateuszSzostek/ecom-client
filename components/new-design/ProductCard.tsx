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

export default function ProductCard({ product }: { product: ProductCardType }) {
  return (
    <Link href={`/product/${product.handle}`}>
      <div className="rounded-sm bg-white border-1 border-gray-200 py-6 px-4 text-center hover:shadow-md transition-shadow duration-300 h-full flex flex-col items-center">
        <div className="mb-7 relative w-32 h-32">
          <Image
            width={300}
            height={300}
            src={product.thumbnail}
            alt={product.title}
          />
        </div>
        <div className="w-full flex flex-col items-start">
          <div className={`text-sm font-bold text-gray-800 mt-1 f-full mb-2`}>
            PLN {product.price}
          </div>
          <h3 className="text-xs text-gray-500 mb-1 text-start">
            {product.title}
          </h3>
        </div>
      </div>
    </Link>
  );
}
