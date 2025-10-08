export const dynamic = "force-static";

import { getProductDisplayByTags } from "@/lib/api/products";
import Sidebar from "@/components/new-design/Sidebar";
import Deals from "@/components/new-design/Deals";
import Section from "@/components/new-design/Section";
import HeroBanner from "@/components/new-design/HeroBanner";
import SupplierQuote from "@/components/new-design/SupplierQuote";
import Recommended from "@/components/new-design/Recommended";
import Services from "@/components/new-design/Services";
import { mapProductsToCards } from "@/components/new-design/utils";
import bg1 from "@/public/assets/images/raster/123.jpg";
import bg2 from "@/public/assets/images/raster/1234.jpg";

export async function generateStaticParams() {
  if (process.env.NODE_ENV === "development") {
    return [];
  }

  const ids = await getProductDisplayByTags(["SALES"], 10);

  return ids.map((id) => ({ id: id.toString() }));
}

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export default async function Home({}: ProductPageProps) {
  const salesProducts = await getProductDisplayByTags(["SALES"], 1);
  const summerProducts = await getProductDisplayByTags(["SUMMER"], 10);
  const winterProducts = await getProductDisplayByTags(["WINTER"], 10);
  const chrismastProducts = await getProductDisplayByTags(["CHRISMAST"], 10);

  console.warn("FRON END PRODCTS: ");
  console.warn(summerProducts);
  //  console.warn(summerProducts);
  //  console.warn(winterProducts);
  //  console.warn(chrismastProducts);

  return (
    <>
      <div className="flex max-w-[1740px] mx-auto px-4 pt-4 gap-6">
        <Sidebar />
        <div className="flex-1 space-y-6">
          <HeroBanner />
        </div>
      </div>
      <div className="flex col max-w-[1740px] mx-auto px-4 pt-4 gap-6">
        <div className="flex-1 space-y-6">
          <Deals products={mapProductsToCards(salesProducts)} />
          <Section
            title="Home and outdoor"
            sideTitle="Home and outdoor"
            products={mapProductsToCards(summerProducts)}
            bgImage={bg1}
          />
          <Section
            sideTitle="Consumer electronics and gadgets"
            title="Consumer electronics and gadgets"
            products={mapProductsToCards(winterProducts)}
            bgImage={bg2}
          />
          <SupplierQuote />
          <Recommended products={mapProductsToCards(chrismastProducts)} />
          <Services />
        </div>
      </div>

      {/*
<PromoBannerNew />
      <div className=" mt-2 text-white py-4   content-container">
        <h2 className="text-3xl font-bold mb-6 text-gray-700">Sales</h2>
        <ProductsTinyListTemplate products={salesProducts} />
      </div>
      <div className=" mt-2 text-white py-4 content-container">
        <TinyBanner banner={banner1} />
      </div>
      <div className=" mt-2 text-white py-4   content-container">
        <h2 className="text-3xl font-bold mb-6 text-gray-700">Summer</h2>
        <ProductsTinyListTemplate products={summerProducts} />
      </div>
      <div className=" mt-2 text-white py-4 content-container">
        <TinyBanner banner={banner2} />
      </div>
      <div className=" mt-2 text-white py-4  content-container">
        <h2 className="text-3xl font-bold mb-6 text-white">Winter</h2>
        <ProductsTinyListTemplate products={winterProducts} />
      </div>
      <div className="mt-2text-white  shadow-md content-container pl-0 pr-0">
        <TinyBanner banner={banner3} />
      </div>
      <div className="mt-4 text-white py-4 content-container">
        <h2 className="text-3xl font-bold mb-6 text-white">Chrismast</h2>
        <ProductsTinyListTemplate products={chrismastProducts} />
      </div>
      <div className="mt-2 text-white  shadow-md content-container pl-0 pr-0">
        <TinyBanner banner={banner4} />
      </div>
      */}
    </>
  );
}
