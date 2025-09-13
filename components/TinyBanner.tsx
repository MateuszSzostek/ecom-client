import Image, { StaticImageData } from "next/image";

export default function TinyBanner({ banner }: { banner: StaticImageData }) {
  return (
    <div className="relative w-full text-center py-10 shadow-md">
      <Image
        src={banner}
        alt="Wireless headset"
        fill
        className="object-cover w-full h-48"
      />
      <h2 className="text-2xl font-bold">Placeholder for Promotional Banner</h2>
    </div>
  );
}
