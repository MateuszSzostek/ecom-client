import ProductCard, { ProductCardType } from "./ProductCard";

const items = [
  { name: "T-shirts with multiple colors", price: 10.3, img: "/tshirt.png" },
  { name: "Jeans shorts for men blue color", price: 10.3, img: "/shorts.png" },
  { name: "Brown winter coat medium size", price: 12.5, img: "/coat.png" },
  { name: "Jeans bag for travel for men", price: 34.0, img: "/bag.png" },
  { name: "Leather wallet", price: 99.0, img: "/wallet.png" },
  { name: "Canon camera black, 10x zoom", price: 9.99, img: "/camera.png" },
  { name: "Headset for gaming with mic", price: 8.99, img: "/headset.png" },
  { name: "Smartwatch silver color modern", price: 10.3, img: "/watch.png" },
  {
    name: "Blue wallet for men leather material",
    price: 10.3,
    img: "/wallet2.png",
  },
  { name: "Jeans bag for travel for men", price: 80.95, img: "/bag2.png" },
];

export default function Recommended({
  products,
}: {
  products: ProductCardType[];
}) {
  return (
    <section className="">
      <h2 className="text-lg font-semibold mb-4">Recommended items</h2>
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
        {products.map((item) => (
          <ProductCard key={item.title} product={item} />
        ))}
        {products.map((item) => (
          <ProductCard key={item.title} product={item} />
        ))}
        {products.map((item) => (
          <ProductCard key={item.title} product={item} />
        ))}
      </div>
    </section>
  );
}
