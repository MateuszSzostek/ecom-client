import Image from "next/image";
import React from "react";

import banner2 from "@/public/assets/images/raster/banner-2.png";
import banner1 from "@/public/assets/images/raster/banner-1.png";

export default function PromoBannerNew() {
  return (
    <div className="content-container mx-auto relative overflow-hidden">
      {/* Radio i slides-wrapper muszą być rodzeństwem */}
      <input
        type="radio"
        name="carousel"
        id="slide1"
        className="hidden peer"
        defaultChecked
      />
      <input type="radio" name="carousel" id="slide2" className="hidden peer" />

      {/* Slajdy */}
      <div
        id="slides-wrapper"
        className="flex flex-nowrap w-[200%] transition-transform duration-700 ease-in-out"
      >
        {/* Slajd 1 */}
        <div className="relative flex flex-col md:flex-row items-center justify-between px-8 py-2 text-white w-full">
          <Image fill src={banner2} alt="mi" className="h-5" />
          <div style={{ zIndex: 10 }}>
            <div className="bg-gold inline-block px-4 py-2 mb-4">
              <p className="font-bold text-lg leading-snug text-gray-700">
                Darmowe dostawy na rok <br /> w promocji -50%
              </p>
            </div>
            <p className="text-xl text-gray-800">
              za jedyne{" "}
              <span className="text-4xl font-bold text-gray-700">29,90</span> zł
            </p>
            <p className="text-xs mt-2 text-gray-800 max-w-md font-bold">
              Najniższa cena z 30 dni przed obniżką: 59,90 zł. Promocyjna cena
              obejmuje jeden okres rozliczeniowy (12 miesięcy). Promocja dla
              wybranych użytkowników i trwa do 14 września 2025
            </p>
          </div>
          <div style={{ zIndex: 10 }}>
            <Image
              width={256}
              height={256}
              src="/assets/images/raster/example-image-2.png"
              alt="Promocja darmowej dostawy"
              className=" max-w-xs"
            />
          </div>
        </div>

        {/* Slajd 2 */}
        <div className="relative flex flex-col md:flex-row items-center justify-between px-8 py-6 text-white w-full">
          <Image fill src={banner1} alt="mi" className="h-5" />
          <div style={{ zIndex: 10 }}>
            <div className="bg-gold inline-block px-4 py-2 mb-4">
              <p className="font-bold text-lg text-black  leading-snug">
                Specjalna oferta <br /> tylko teraz!
              </p>
            </div>
            <p className="text-xl text-gray-800">
              w cenie{" "}
              <span className="text-4xl font-bold text-gray-700">49,99</span> zł
            </p>
            <p className="text-xs mt-2 text-gray-800 max-w-md font-bold">
              Promocja limitowana. Oferta dostępna do wyczerpania zapasów.
              Skorzystaj już dziś!
            </p>
          </div>
          <div
            className="mt-6 md:mt-0 md:ml-8 flex-shrink-0"
            style={{ zIndex: 10 }}
          >
            <Image
              width={256}
              height={256}
              src="/assets/images/raster/example-image-2.png"
              alt="Specjalna oferta"
              className="max-w-xs"
            />
          </div>
        </div>
      </div>

      {/* Kropki - labelki powiązane z radiem */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-3 z-10">
        <label
          htmlFor="slide1"
          className="cursor-pointer w-4 h-4 rounded-full bg-gold ring-2 ring-gold transition-opacity opacity-50 hover:opacity-100 peer-checked:bg-gold"
        />
        <label
          htmlFor="slide2"
          className="cursor-pointer w-4 h-4 rounded-full bg-gold ring-2 ring-gold transition-opacity opacity-50 hover:opacity-100 peer-checked:bg-gold"
        />
      </div>

      {/* CSS do przesuwania slajdów */}
      <style>{`
        #slide1:checked ~ #slides-wrapper {
          transform: translateX(0%);
        }
        #slide2:checked ~ #slides-wrapper {
          transform: translateX(-50%);
        }

        /* Aktywny label podświetlony */
        #slide1:checked ~ div > label[for="slide1"] {
          opacity: 1;
          background-color: #d4af37;
        }
        #slide2:checked ~ div > label[for="slide2"] {
          opacity: 1;
          background-color: #d4af37;
        }
      `}</style>
    </div>
  );
}
