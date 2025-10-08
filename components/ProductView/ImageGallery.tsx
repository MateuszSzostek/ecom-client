"use client";

import React, { useState } from "react";

import Image from "next/image";

export default function ImageGalery({ images }: { images: string[] }) {
  const [currentImage, setCurrentImage] = useState(images[0]);

  return (
    <div className="col-span-2">
      <div className="rounded-sm shadow flex items-center justify-center border border-gray-100">
        <Image
          src={currentImage}
          alt="Background"
          width={1200}
          height={1200}
          className="object-cover"
          priority
        />
      </div>
      <div className="flex gap-2 mt-4  flex-wrap">
        {images?.map((img, i) => (
          <div
            onClick={() => setCurrentImage(img)}
            key={i}
            className="w-16 h-16 shadow rounded-sm flex items-center justify-center cursor-pointer border border-gray-100 hover:shadow-gray-600 transition"
          >
            <Image
              src={img}
              alt="Background"
              width={200}
              height={200}
              className="object-cover"
              priority
            />
          </div>
        ))}
      </div>
    </div>
  );
}
