"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ProductCard, { ProductCardType } from "./ProductCard";
import ProductSaleCard from "./ProductSaleCard";

export default function Deals({ products }: { products: ProductCardType[] }) {
  const [timeLeft, setTimeLeft] = useState({
    days: 4,
    hours: 13,
    minutes: 34,
    seconds: 56,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev;

        seconds -= 1;

        if (seconds < 0) {
          seconds = 59;
          minutes -= 1;

          if (minutes < 0) {
            minutes = 59;
            hours -= 1;

            if (hours < 0) {
              hours = 23;
              days -= 1;

              if (days < 0) {
                return { days: 0, hours: 0, minutes: 0, seconds: 0 };
              }
            }
          }
        }

        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="flex bg-white flex-row max-w-7xl  border border-gray-200 container ">
      <div className="flex flex-col p-6 border-r-1 border-gray-200 pr-10">
        <h2 className="text-xl font-bold text-gray-800">Deals and offers</h2>
        <div className="flex gap-6">
          {/* Timer section */}
          <div className="flex flex-col w-48  ">
            <p className="text-sm text-gray-600 mb-4">Offer ends in:</p>
            <div className="flex gap-1">
              <div>
                <div className="bg-gray-700 text-white font-bold text-xl px-3 py-2 ">
                  {timeLeft.days.toString().padStart(2, "0")}
                  <div className="text-xs mt-1">Days</div>
                </div>
              </div>

              <div>
                <div className="bg-gray-700 text-white font-bold text-xl px-3 py-2">
                  {timeLeft.hours.toString().padStart(2, "0")}
                  <div className="text-xs mt-1">Hour</div>
                </div>
              </div>

              <div>
                <div className="bg-gray-700 text-white font-bold text-xl px-3 py-2">
                  {timeLeft.minutes.toString().padStart(2, "0")}
                  <div className="text-xs mt-1">Min</div>
                </div>
              </div>

              <div>
                <div className="bg-gray-700 text-white font-bold text-xl px-3 py-2">
                  {timeLeft.seconds.toString().padStart(2, "0")}
                  <div className="text-xs mt-1">Sec</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-6 ">
        {/* Products grid */}
        <div className="grid grid-cols-5 flex-1">
          {products.map((product) => (
            <ProductSaleCard key={product.title} product={product} />
          ))}
          {products.map((product) => (
            <ProductSaleCard key={product.title} product={product} />
          ))}
          {products.map((product) => (
            <ProductSaleCard key={product.title} product={product} />
          ))}
          {products.map((product) => (
            <ProductSaleCard key={product.title} product={product} />
          ))}
          {products.map((product) => (
            <ProductSaleCard key={product.title} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
