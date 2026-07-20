"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function ProductGallery({ images, name }) {
  const imageList =
    Array.isArray(images) && images.length > 0
      ? images
      : [];

  const [selectedImage, setSelectedImage] = useState(
    imageList[0] || ""
  );

  useEffect(() => {
    setSelectedImage(imageList[0] || "");
  }, [images]);

  if (imageList.length === 0) {
    return (
      <div className="bg-gray-100 rounded-3xl h-[600px] flex items-center justify-center">
        <p className="text-gray-500">No Image Available</p>
      </div>
    );
  }

  return (
    <div>
      {/* Main Image */}
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
        <Image
          src={selectedImage}
          alt={name}
          width={700}
          height={700}
          unoptimized
          className="w-full h-[600px] object-cover"
        />
      </div>

      {/* Thumbnails */}
      {imageList.length > 1 && (
        <div className="flex gap-4 mt-5 flex-wrap">
          {imageList.map((img, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(img)}
              className={`border-2 rounded-xl overflow-hidden ${
                selectedImage === img
                  ? "border-purple-700"
                  : "border-gray-200"
              }`}
            >
              <Image
                src={img}
                alt={`${name}-${index}`}
                width={90}
                height={90}
                unoptimized
                className="w-20 h-20 object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
