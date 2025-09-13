import React from "react";
import { Star, Truck } from "lucide-react";
import Image from "next/image";

export default function ProductCard() {
  return (
    <div className="max-w-sm rounded-2xl shadow-md overflow-hidden border border-gray-200 bg-white">
      <div className="relative">
        <Image
          width={100}
          height={100}
          src="https://picsum.photos/200/300"
          alt="Wireless headset"
          className="w-full h-48 object-contain p-4"
        />
        <span className="absolute top-3 left-3 bg-emerald-500 text-white text-xs font-semibold px-2 py-1 rounded-md shadow-sm">
          20% OFF
        </span>
      </div>

      <div className="p-4 space-y-2">
        <h2 className="text-lg font-semibold text-gray-800">
          Wireless headset
        </h2>

        <div className="flex items-center text-sm text-gray-600">
          <div className="flex text-emerald-500">
            {Array(5)
              .fill(0)
              .map((_, i) => (
                <Star key={i} size={16} fill="currentColor" stroke="none" />
              ))}
          </div>
          <span className="ml-2 text-gray-500">4.7 (65 reviews)</span>
        </div>

        <p className="text-sm text-gray-600">
          Premium noise-cancelling headphones with surround sound technology and
          high comfort
        </p>

        <div className="text-2xl font-bold text-emerald-700">$98,96</div>

        <div className="flex items-center text-sm text-emerald-600 font-medium">
          <Truck size={16} className="mr-1" /> Free Shipping
        </div>

        <div className="mt-4 space-y-2">
          <button className="w-full border border-gray-300 rounded-lg py-2 hover:bg-gray-100 text-sm font-medium">
            Add to cart
          </button>
          <button className="w-full bg-emerald-600 text-white rounded-lg py-2 hover:bg-emerald-700 text-sm font-medium">
            Buy now
          </button>
        </div>
      </div>
    </div>
  );
}
