"use client";

import { useState } from "react";
import Image from "next/image";

export default function ProductGallery({ images, name }) {

  const [selectedImage, setSelectedImage] = useState(images[0]);

  return (
    <div>

      {/* Main Image */}
      <Image
        src={selectedImage}
        alt={name}
        width={700}
        height={700}
        className="w-full h-[600px] object-cover rounded-3xl shadow-2xl"
      />

      {/* Thumbnails */}
      <div className="flex gap-4 mt-5">

        {images.map((img, index) => (

          <Image
            key={index}
            src={img}
            alt={name}
            width={120}
            height={120}
            onClick={() => setSelectedImage(img)}
            className={`w-24 h-24 rounded-xl object-cover cursor-pointer border-2 transition ${
              selectedImage === img
                ? "border-purple-600"
                : "border-gray-200"
            }`}
          />

        ))}

      </div>

    </div>
  );
}