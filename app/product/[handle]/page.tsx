export const dynamic = "force-static";

import {
  getAllProductHandles,
  getProductDisplayByHandle,
} from "../../../lib/api/products";
import ProductPreview from "@/components/ProductView/ProductView";
import { Product as ProductType, PROVIDER } from "@/types";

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
