import Image from "next/image";
import bgImage from "@/public/assets/images/raster/warehouse.jpg";

export default function SupplierQuote() {
  return (
    <section className="relative rounded-sm overflow-hidden p-6 flex flex-col md:flex-row items-center justify-between gap-6">
      {/* Background image */}
      <Image
        src={bgImage} // your imported Next.js background
        alt="Background"
        fill
        className="object-cover"
        priority
      />
      {/* Overlay for content */}
      <div className="absolute inset-0 bg-blue-900/60" />{" "}
      {/* dark overlay for contrast */}
      {/* Text left */}
      <div className="relative flex-1 text-white">
        <h2 className="text-2xl font-bold">
          An easy way to send requests to all suppliers
        </h2>
        <p className="mt-2 text-sm opacity-90">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
          eiusmod tempor incididunt.
        </p>
      </div>
      {/* Form */}
      <div className="relative bg-white p-6 rounded-sm shadow w-full md:w-96">
        <h3 className="text-lg font-semibold mb-4">Send quote to suppliers</h3>
        <form className="space-y-3">
          <input
            type="text"
            placeholder="What item you need?"
            className="w-full border px-3 py-2 text-sm"
          />
          <textarea
            placeholder="Type more details"
            className="w-full border px-3 py-2 text-sm"
            rows={3}
          />
          <div className="flex gap-2">
            <input
              type="number"
              placeholder="Quantity"
              className="flex-1 border px-3 py-2 text-sm"
            />
            <select className="border px-3 py-2 text-sm">
              <option>Pcs</option>
              <option>Kg</option>
              <option>Box</option>
            </select>
          </div>
          <button
            type="submit"
            className="w-full text-gray-800 bg-gold  py-2 font-black transition"
          >
            Send inquiry
          </button>
        </form>
      </div>
    </section>
  );
}
