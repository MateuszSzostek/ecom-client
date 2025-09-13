export const dynamic = "force-static";

import {
  getAllProductHandles,
  getProductDisplayByHandle,
} from "../../../lib/api/products";
import ProductPreview from "@/components/ProductView";
import { Product as ProductType, PROVIDER } from "@/types";

export const MOCK_PRODUCT: ProductType = {
  id: "dev-1",
  name: "Example Product",
  description:
    "This is a full description of the example product used for development.",
  shortDescription: "Example product subtitle",
  provider: PROVIDER.IKONKA,
  nettPrice: "99.99",
  providerNettoPrice: 80,
  margin: "20%",
  vat: 23,
  netProfit: 19.99,
  suggesterDetailPrice: 120,
  code: "EX1234",
  tooBigForParcelLocker: false,
  deliveryTime: "2-3 days",
  nextDelivery: "2025-09-05",
  length: "20cm",
  height: "10cm",
  weight: "0.5kg",
  amountInBox: 1,
  state: 1,
  linkToInstruction: "https://example.com/instruction.pdf",
  linkToPictures: "https://example.com/pictures",
  volume: "0.01m3",
  categories: ["Electronics", "Gadgets"],
  tags: ["example", "dev", "mock"],
  pictures: [
    "https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/Xiaomi_logo.svg/1024px-Xiaomi_logo.svg.png",
  ],
  pendingUpdates: [],
  priceChanged: false,
  categoryMissing: false,
  price: 99.99,
};

export async function generateStaticParams() {
  //  if (process.env.NODE_ENV === "development") {
  //    return [];
  //  }

  const ids = await getAllProductHandles();

  return ids.map((handle) => ({ handle: handle }));
}

interface ProductPageProps {
  params: Promise<{ handle: string }>;
}

//interface ProductPageProps {
//  params: { handle: string };
//}

export default async function Product({ params }: ProductPageProps) {
  let product: ProductType;

  //  if (process.env.NODE_ENV === "development") {
  //    product = MOCK_PRODUCT;
  //  } else {
  const { handle } = await params; // destructure after awaiting
  product = await getProductDisplayByHandle(handle);
  console.log(product);
  if (!product) return <h1>Nie znaleziono produktu</h1>;
  //  }

  return (
    <>
      <ProductPreview
        id={product?.id}
        thumbnail={product.pictures[0]}
        title={product?.name}
        shortDescription={product?.shortDescription || "Product subtitle"}
        price={product?.price}
        provider={PROVIDER.IKONKA}
        description={product?.description}
        images={product?.pictures}
      />
    </>
  );
}
