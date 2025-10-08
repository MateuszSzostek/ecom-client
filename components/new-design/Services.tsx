import Image from "next/image";
import blog1 from "@/public/assets/images/raster/blog-1.jpg";
import blog2 from "@/public/assets/images/raster/blog-2.jpg";
import blog3 from "@/public/assets/images/raster/blog-3.jpg";
import blog4 from "@/public/assets/images/raster/blog-4.jpg";

const services = [
  {
    title: "Source from Industry Hubs",
    img: blog1,
  },
  {
    title: "Customize Your Products",
    img: blog2,
  },
  {
    title: "Fast, reliable shipping by ocean or air",
    img: blog3,
  },
  {
    title: "Product monitoring and inspection",
    img: blog4,
  },
];

export default function Services() {
  return (
    <section className="">
      <h2 className="text-lg font-semibold mb-4">Meet Us Through Blog</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {services.map((s, idx) => (
          <div
            key={s.title}
            className="relative overflow-hidden cursor-pointer group bg-white rounded-sm shadow"
          >
            <Image
              src={s.img}
              width={200}
              height={260}
              alt={`Miniatura ${idx + 1}`}
              className="w-full h-32 object-cover group-hover:scale-105 transition"
            />

            <div className="inset-0 flex transition m-3">
              <p className="text-gray-800 text-center text-sm font-medium px-2">
                {s.title}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
