export const dynamic = "force-static";

import { getProductDisplayByTags } from "@/lib/api/products";
import PromoBannerNew from "../components/NEW/PromoBannerNew";
import ProductsTinyListTemplate from "../components/NEW/products-tiny-list/templates";
import TinyBanner from "../components/TinyBanner";
import banner1 from "@/public/assets/images/raster/banner-1.png";
import banner2 from "@/public/assets/images/raster/banner-2.png";
import banner3 from "@/public/assets/images/raster/banner-3.png";
import banner4 from "@/public/assets/images/raster/banner-4.png";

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
    </>
  );
}
