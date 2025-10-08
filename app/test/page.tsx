export const dynamic = "force-static";

import { getProductDisplayByTags } from "@/lib/api/products";
import Header from "@/components/new-design/Header/Header";
import Sidebar from "@/components/new-design/Sidebar";
import Deals from "@/components/new-design/Deals";
import Section from "@/components/new-design/Section";
import HeroBanner from "@/components/new-design/HeroBanner";
import SupplierQuote from "@/components/new-design/SupplierQuote";
import Recommended from "@/components/new-design/Recommended";
import Services from "@/components/new-design/Services";
import Suppliers from "@/components/new-design/Suppliers";
import Newsletter from "@/components/new-design/Newsletter";
import Footer from "@/components/Footer";
import { mapProductsToCards } from "@/components/new-design/utils";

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
      <Header />
      <div className="p-8 space-y-8 bg-synth-midnight-900 text-white font-mono">
        <div>
          <h2 className="mb-2 text-lg font-bold">Synth Pink</h2>
          <div className="flex gap-2">
            <div className="w-20 h-20 bg-synth-pink-300 flex items-center justify-center">
              300
            </div>
            <div className="w-20 h-20 bg-synth-pink-500 flex items-center justify-center">
              500
            </div>
            <div className="w-20 h-20 bg-synth-pink-700 flex items-center justify-center">
              700
            </div>
          </div>
        </div>
        <div>
          <h2 className="mb-2 text-lg font-bold">Synth Purple</h2>
          <div className="flex gap-2">
            <div className="w-20 h-20 bg-synth-purple-300 flex items-center justify-center">
              300
            </div>
            <div className="w-20 h-20 bg-synth-purple-500 flex items-center justify-center">
              500
            </div>
            <div className="w-20 h-20 bg-synth-purple-700 flex items-center justify-center">
              700
            </div>
          </div>
        </div>

        <div>
          <h2 className="mb-2 text-lg font-bold">Synth Violet</h2>
          <div className="flex gap-2">
            <div className="w-20 h-20 bg-synth-violet-500 flex items-center justify-center">
              500
            </div>
            <div className="w-20 h-20 bg-synth-violet-700 flex items-center justify-center">
              700
            </div>
            <div className="w-20 h-20 bg-synth-violet-900 flex items-center justify-center">
              900
            </div>
          </div>
        </div>
        <div>
          <h2 className="mb-2 text-lg font-bold">Synth Cyan</h2>
          <div className="flex gap-2">
            <div className="w-20 h-20 bg-synth-cyan-300 flex items-center justify-center">
              300
            </div>
            <div className="w-20 h-20 bg-synth-cyan-400 flex items-center justify-center">
              400
            </div>
            <div className="w-20 h-20 bg-synth-cyan-600 flex items-center justify-center">
              600
            </div>
          </div>
        </div>

        <div>
          <h2 className="mb-2 text-lg font-bold">Synth Blue</h2>
          <div className="flex gap-2">
            <div className="w-20 h-20 bg-synth-blue-400 flex items-center justify-center">
              400
            </div>
            <div className="w-20 h-20 bg-synth-blue-600 flex items-center justify-center">
              600
            </div>
            <div className="w-20 h-20 bg-synth-blue-800 flex items-center justify-center">
              800
            </div>
          </div>
        </div>

        <div>
          <h2 className="mb-2 text-lg font-bold">Synth Orange</h2>
          <div className="flex gap-2">
            <div className="w-20 h-20 bg-synth-orange-400 flex items-center justify-center">
              400
            </div>
            <div className="w-20 h-20 bg-synth-orange-500 flex items-center justify-center">
              500
            </div>
            <div className="w-20 h-20 bg-synth-orange-700 flex items-center justify-center">
              700
            </div>
          </div>
        </div>

        <div>
          <h2 className="mb-2 text-lg font-bold">Synth Midnight</h2>
          <div className="flex gap-2">
            <div className="w-20 h-20 bg-synth-midnight-700 flex items-center justify-center">
              700
            </div>
            <div className="w-20 h-20 bg-synth-midnight-800 flex items-center justify-center">
              800
            </div>
            <div className="w-20 h-20 bg-synth-midnight-900 flex items-center justify-center">
              900
            </div>
          </div>
        </div>
      </div>
      <div className="p-8 space-y-8 bg-synth-midnight-900 text-white font-mono">
        <div>
          <h2 className="mb-2 text-lg font-bold">Synth Pink</h2>
          <div className="flex gap-2">
            <div className="w-20 h-20 bg-synth-pink-300 flex items-center justify-center">
              300
            </div>
            <div className="w-20 h-20 bg-synth-pink-500 flex items-center justify-center">
              500
            </div>
            <div className="w-20 h-20 bg-synth-pink-700 flex items-center justify-center">
              700
            </div>
          </div>
        </div>
        <div>
          <h2 className="mb-2 text-lg font-bold">Synth Purple</h2>
          <div className="flex gap-2">
            <div className="w-20 h-20 bg-synth-purple-300 flex items-center justify-center">
              300
            </div>
            <div className="w-20 h-20 bg-synth-purple-500 flex items-center justify-center">
              500
            </div>
            <div className="w-20 h-20 bg-synth-purple-700 flex items-center justify-center">
              700
            </div>
          </div>
        </div>

        <div>
          <h2 className="mb-2 text-lg font-bold">Synth Violet</h2>
          <div className="flex gap-2">
            <div className="w-20 h-20 bg-synth-violet-500 flex items-center justify-center">
              500
            </div>
            <div className="w-20 h-20 bg-synth-violet-700 flex items-center justify-center">
              700
            </div>
            <div className="w-20 h-20 bg-synth-violet-900 flex items-center justify-center">
              900
            </div>
          </div>
        </div>
        <div>
          <h2 className="mb-2 text-lg font-bold">Synth Cyan</h2>
          <div className="flex gap-2">
            <div className="w-20 h-20 bg-synth-cyan-300 flex items-center justify-center">
              300
            </div>
            <div className="w-20 h-20 bg-synth-cyan-400 flex items-center justify-center">
              400
            </div>
            <div className="w-20 h-20 bg-synth-cyan-600 flex items-center justify-center">
              600
            </div>
          </div>
        </div>

        <div>
          <h2 className="mb-2 text-lg font-bold">Synth Blue</h2>
          <div className="flex gap-2">
            <div className="w-20 h-20 bg-synth-blue-400 flex items-center justify-center">
              400
            </div>
            <div className="w-20 h-20 bg-synth-blue-600 flex items-center justify-center">
              600
            </div>
            <div className="w-20 h-20 bg-synth-blue-800 flex items-center justify-center">
              800
            </div>
          </div>
        </div>

        <div>
          <h2 className="mb-2 text-lg font-bold">Synth Orange</h2>
          <div className="flex gap-2">
            <div className="w-20 h-20 bg-synth-orange-400 flex items-center justify-center">
              400
            </div>
            <div className="w-20 h-20 bg-synth-orange-500 flex items-center justify-center">
              500
            </div>
            <div className="w-20 h-20 bg-synth-orange-700 flex items-center justify-center">
              700
            </div>
          </div>
        </div>

        <div>
          <h2 className="mb-2 text-lg font-bold">Synth Midnight</h2>
          <div className="flex gap-2">
            <div className="w-20 h-20 bg-synth-midnight-700 flex items-center justify-center">
              700
            </div>
            <div className="w-20 h-20 bg-synth-midnight-800 flex items-center justify-center">
              800
            </div>
            <div className="w-20 h-20 bg-synth-midnight-900 flex items-center justify-center">
              900
            </div>
          </div>
        </div>
      </div>
      <Footer />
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
