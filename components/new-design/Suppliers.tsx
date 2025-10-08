import Image from "next/image";
import bgImage from "@/public/assets/images/raster/warehouse.jpg";

const suppliers = [{ country: "Ikonka" }];

export default function Suppliers() {
  return (
    <section className="relative rounded-sm  shadow overflow-hidden h-auto flex col max-w-[1740px] mx-auto gap-6 mt-6">
      {/* Background image */}
      <Image
        src={bgImage} // your imported Next.js image
        alt="Background"
        fill // makes it cover the parent container
        className="object-cover"
        priority
      />

      {/* Overlay content */}
      <div className="relative bg-white/80 p-4 rounded-lg">
        <h2 className="text-lg font-semibold mb-4">Suppliers</h2>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 text-sm">
          {suppliers.map((s) => (
            <div key={s.country} className="flex items-center gap-2">
              <span className="text-xl">{s.flag}</span>
              <div>
                <p className="font-medium">{s.country}</p>
                <p className="text-gray-500">{s.domain}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
