import { Heart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface SearchProductCardProps {
  title: string;
  price: string;
  oldPrice?: string;
  rating: number;
  thumbnail: string;
  freeShipping?: boolean;
  shortDescription: string;
  handle: string;
}

export default function SearchProductCard({
  title,
  price,
  oldPrice,
  rating,
  thumbnail,
  freeShipping,
  shortDescription,
  handle,
}: SearchProductCardProps) {
  return (
    <Link
      href={`product/${handle}`}
      className="flex gap-4 border-gray-500 rounded-sm p-4 bg-white shadow-sm hover:shadow-md transition opacity-0 animate-fadeIn"
    >
      <Image
        width={200}
        height={200}
        src={thumbnail}
        alt="Wireless headset"
        className="w-32 h-32 object-contain rounded-lg"
      />
      <div className="flex flex-col justify-between flex-1">
        <div>
          <h3 className="font-semibold text-gray-800">{title}</h3>

          <div className="mt-2 flex items-center gap-2">
            <span className="text-lg font-bold text-gray-900">{price}</span>
            {oldPrice && (
              <span className="line-through text-gray-400 text-sm">
                {oldPrice}
              </span>
            )}
            {freeShipping && (
              <span className="text-green-500 text-sm font-medium">
                Free Shipping
              </span>
            )}
          </div>

          <div className="mt-2 flex items-center gap-2 text-sm text-gray-500">
            <span>{"⭐".repeat(Math.round(rating))}</span>
            <span>{rating}</span>
          </div>

          <p className="mt-2 text-sm text-gray-500 line-clamp-2">
            {shortDescription}
          </p>
        </div>

        <a href="#" className="text-blue-500 text-sm mt-2 hover:underline"></a>
      </div>

      <button className="self-start">
        <Heart className="w-6 h-6 text-gray-400 hover:text-red-500 hover:cursor-pointer" />
      </button>
    </Link>
  );
}
