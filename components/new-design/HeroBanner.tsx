import Image from "next/image";
import bannerBg from "@/public/assets/images/raster/v.jpg";
import Button from "../Button/Button";

export default function HeroBanner() {
  return (
    <div className="flex gap-4">
      {/* Banner with green background */}
      <div className="relative flex-1 rounded-sm p-6 flex items-center justify-between h-72 overflow-hidden">
        {/* Background image */}
        <Image
          src={bannerBg}
          alt="Background"
          fill
          className="object-cover"
          priority
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60 z-0" />

        {/* Left content */}
        <div className="relative z-10">
          <h2 className="text-2xl text-gray-200 font-bold">Najnowsze trendy</h2>
          <p className="text-gray-200  text-lg">Electronic items</p>
          <Button> Zobacz wiecej</Button>
        </div>

        {/* Center image */}
        <div className="relative z-10">
          <Image
            width={300}
            height={300}
            src="/assets/images/raster/example-image-2.png"
            alt="Product"
          />
        </div>
      </div>

      {/* Right vertical CTAs */}
      <div className="flex flex-col gap-3 w-60 h-72">
        <div className="flex flex-col gap-3 w-60 h-72">
          <div className="p-3 flex-1 bg-synth-orange-400 rounded-md flex flex-col items-center justify-center gap-3 text-white">
            {/* Tekst */}
            <span className="text-lg font-semibold">
              Hi, user let’s get stated
            </span>
            {/* Przycisk 2 */}
            <Button>Dolacz teraz</Button>
          </div>
          <div className="p-3 flex-1 bg-synth-pink-300 rounded-md flex items-center justify-center text-white">
            Get US $10 off with a new supplier
          </div>
          <div className="p-3 flex-1 bg-synth-blue-400 rounded-md flex items-center justify-center text-white">
            Send quotes with supplier preferences
          </div>
        </div>
      </div>
    </div>
  );
}
