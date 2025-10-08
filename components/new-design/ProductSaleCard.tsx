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
      <div className=" border-r-1 border-gray-200 p-4 text-center hover:shadow-md transition-shadow duration-300 h-full flex flex-col items-center">
        <div className="mb-7 relative w-32 h-32">
          <Image
            width={256}
            height={256}
            src={product.thumbnail}
            alt={product.title}
          />
        </div>
        <h3 className="text-xs text-gray-800 mb-1">{product.title}</h3>
        <div
          className={`text-lg font-bold 
     
              text-gray-700 mt-1
          `}
        >
          PLN {product.price}
        </div>
        <div
          className={`text-xs font-bold bg-red-100 mt-2
             text-red-500 rounded-xl py-1 px-3
     
          `}
        >
          -25%
        </div>
      </div>
    </Link>
  );
}
