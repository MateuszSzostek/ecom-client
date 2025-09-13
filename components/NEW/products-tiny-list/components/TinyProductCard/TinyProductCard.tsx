import React from "react";
import { Star, Truck } from "lucide-react";
import Image from "next/image";

type TinyProductCard = {
  thumbnail: string;
  title: string;
  metadata?: {
    rate: number;
  };
  price: number;
  handle: string;
};

export default function TinyProductCard(props: TinyProductCard) {
  return (
    <div
      className="max-w-sm w-full h-full flex flex-col  overflow-hidden  text-gray-700"
      style={{ maxWidth: "226px" } as React.CSSProperties}
    >
      <div className="relative">
        <a href={`/product/${props.handle}`} className="group">
          <Image
            width={226}
            height={226}
            src={props?.thumbnail}
            alt={props?.title}
            className="w-full h-32 object-cover"
          />
        </a>
      </div>

      <div className="flex flex-col flex-grow">
        {/* Górna część tylko tytuł */}
        <div className="mb-auto">
          <a href={`/products/${props.handle}`} className="group">
            <h2
              style={{ lineHeight: "23px" }}
              className="text-sm font-semibold"
            >
              {props?.title}
            </h2>
          </a>
        </div>

        {/* Dolna część - od gwiazdek do dołu, wyjustowana do dołu */}
        <div className="flex flex-col space-y-1.5">
          <div className="flex items-center text-xs">
            <div className="flex text-gold">
              {[...Array(4)].map((_, i) => (
                <Star key={i} size={14} fill="currentColor" stroke="none" />
              ))}
              <Star size={14} stroke="currentColor" className="text-gold" />
            </div>
          </div>

          <span className="text-gray-400 text-xs">4.2 (87 opinii)</span>

          <div className="flex items-baseline gap-1 text-base">
            <span className="text-gray-700 font-bold text-lg">
              {props?.price} PLN
            </span>
          </div>

          <div className="flex items-center text-xs text-gray-300 font-medium">
            <Truck size={14} className="mr-1 text-gold" /> Darmowa dostawa
          </div>
        </div>
      </div>
    </div>
  );
}
