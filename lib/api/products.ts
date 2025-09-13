export async function getAllProductIds(): Promise<string[]> {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/product/list-id`,
    {
      headers: { "X-API-KEY": `${process.env.NEXT_X_API_KEY}` },
      next: { revalidate: 60 }, // optional: cache for ISR
    }
  );

  if (!res.ok) throw new Error("Failed to fetch product ids");

  const products: string[] = await res.json();
  return products.map((p) => p);
}

export async function getAllProductHandles(): Promise<string[]> {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/product/list-handle`,
    {
      headers: { "X-API-KEY": `${process.env.NEXT_X_API_KEY}` },
      next: { revalidate: 60 },
    }
  );

  if (!res.ok) throw new Error("Failed to fetch product handles");

  const products: string[] = await res.json();

  console.log(products);

  return products.map((p) => p);
}

export async function getProductDisplayById(id: string) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/product/display/${id}`,
    {
      headers: { "X-API-KEY": `${process.env.NEXT_X_API_KEY}` },
      next: { revalidate: 60 },
    }
  );

  if (!res.ok) return null;

  return res.json();
}

export async function getProductDisplayByHandle(handle: string) {
  console.log(handle);
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/product/display/handle/${handle}`,
    {
      headers: { "X-API-KEY": `${process.env.NEXT_X_API_KEY}` },
      next: { revalidate: 60 },
    }
  );

  console.log(res);

  if (!res.ok) return null;

  return res.json();
}

export async function getProductDisplayByTags(
  tags: string[] = [],
  amount: number = 10
) {
  // Build query string from tags
  const queryParams = new URLSearchParams();
  queryParams.append("amount", amount.toString());
  tags.forEach((tag) => queryParams.append("tags", tag));

  const res = await fetch(
    `${
      process.env.NEXT_PUBLIC_API_URL
    }/api/product/for-section?${queryParams.toString()}`,
    {
      headers: { "X-API-KEY": `${process.env.NEXT_X_API_KEY}` },
    }
  );

  if (!res.ok) throw new Error("Failed to fetch products by tags");

  //console.log("RES BODY");
  //console.log(res);
  //console.log("RES BODY ENDd");

  //const text = await res.text();
  //console.log("RAW RESPONSE:", text);

  const products: object[] = await res.json();
  console.log("PRODUCTS: ");
  console.log(products);
  //await res.json();

  //await res.json();
  return products;
}
