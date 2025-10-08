import ProductCard, { ProductCardType } from "./ProductCard";
import TinyProductOfferCard from "./TinyProductOfferCard";
import Image from "next/image";

export default function Section({
  title,
  products,
  sideImage,
  sideTitle,
  sideButtonText,
  bgImage,
}: {
  title: string;
  products: ProductCardType[];
  sideImage: string;
  sideTitle: string;
  sideButtonText: string;
  bgImage: string;
}) {
  return (
    <section className="bg-white  shadow">
      <div className="flex flex-col sm:flex-row">
        {/* Lewa kolumna z obrazkiem */}
        <div className="flex-1 relative overflow-hidden h-64 sm:h-auto ">
          {/* bgImage jako tło */}
          <Image
            src={bgImage}
            alt="bg1"
            fill
            className="object-cover rounded-l-xl "
            // style={{ backgroundColor: "white" }}
          />

          {/* overlay z tekstem i buttonem */}
          <div className="absolute inset-0 bg-black/40 p-4 text-white flex flex-col items-start gap-2 rounded-l-xl">
            <h2 className="text-xl font-bold">{sideTitle}</h2>
            <button className="bg-gold text-gray-700 px-4 py-1 font-semibold w-max">
              Source now
            </button>
          </div>
        </div>

        {/* Prawa kolumna z produktami */}
        <div className="flex-5 w-full">
          {/* Grid produktów */}
          <div className="grid grid-cols-2 sm:grid-cols-4 grid-rows-2 overflow-hidden items-stretch">
            {products.slice(0, 8).map(
              (
                p // tylko pierwsze 8 produktów (2 wiersze po 4 kolumny)
              ) => (
                <TinyProductOfferCard key={p.title} product={p} />
              )
            )}
            {products.slice(0, 8).map(
              (
                p // tylko pierwsze 8 produktów (2 wiersze po 4 kolumny)
              ) => (
                <TinyProductOfferCard key={p.title} product={p} />
              )
            )}
            {products.slice(0, 8).map(
              (
                p // tylko pierwsze 8 produktów (2 wiersze po 4 kolumny)
              ) => (
                <TinyProductOfferCard key={p.title} product={p} />
              )
            )}
            {products.slice(0, 8).map(
              (
                p // tylko pierwsze 8 produktów (2 wiersze po 4 kolumny)
              ) => (
                <TinyProductOfferCard key={p.title} product={p} />
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
