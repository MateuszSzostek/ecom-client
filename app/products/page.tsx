export const dynamic = "force-static";

import PromoBannerNew from "../../components/NEW/PromoBannerNew";
import ProductsTinyListTemplate from "../../components/NEW/products-tiny-list/templates";
import TinyBanner from "../../components/TinyBanner";

export default function Products() {
  return (
    <>
      <PromoBannerNew />
      <div className="bg-gray-800 mt-4 text-white py-4 px-6  shadow-md content-container">
        <h2 className="text-2xl font-bold mb-4 text-white">Polecane</h2>
        <ProductsTinyListTemplate products={[]} />
      </div>
      <div className="mt-4 text-white  shadow-md content-container pl-0 pr-0">
        <TinyBanner />
      </div>
      <div className="bg-gray-800 mt-4 text-white py-4 px-6  shadow-md content-container">
        <h2 className="text-2xl font-bold mb-4 text-white">Polecane</h2>
        <ProductsTinyListTemplate products={[]} />
      </div>
      <div className="mt-4 text-white  shadow-md content-container pl-0 pr-0">
        <TinyBanner />
      </div>
      <div className="bg-gray-800 mt-4 text-white py-4 px-6  shadow-md content-container">
        <h2 className="text-2xl font-bold mb-4 text-white">Polecane</h2>
        <ProductsTinyListTemplate products={[]} />
      </div>
      <div className="mt-4 text-white  shadow-md content-container pl-0 pr-0">
        <TinyBanner />
      </div>
    </>
  );
}
