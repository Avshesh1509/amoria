"use client";

import { useState } from "react";
import Image from "next/image";
import Masonry from "react-masonry-css";
import { FaEye } from "react-icons/fa";

import galleryData from "@/data/galleryData";
import GalleryFilter from "./GalleryFilter";
import GalleryLightbox from "./GalleryLightbox";

export default function GalleryGrid() {
  const categories = [
    "All",
    "Wall Decor",
    "Tray",
    "Photo Frame",
  ];

  const [selected, setSelected] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredGallery =
    selected === "All"
      ? galleryData
      : galleryData.filter(
          (item) => item.category === selected
        );

  const breakpointColumnsObj = {
    default: 3,
    1024: 2,
    640: 1,
  };

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-14">

          <span className="text-purple-700 font-semibold uppercase tracking-widest">
            Handmade Collection
          </span>

          <h2 className="text-5xl font-bold text-gray-900 mt-3">
            Gallery Collection
          </h2>

          <p className="text-gray-500 mt-4 text-lg max-w-2xl mx-auto">
            Explore our handcrafted resin creations made with
            creativity, precision, and premium-quality materials.
          </p>

        </div>

        {/* Filter */}
        <GalleryFilter
          categories={categories}
          selected={selected}
          setSelected={setSelected}
        />

        {/* Gallery */}
        <Masonry
          breakpointCols={breakpointColumnsObj}
          className="flex gap-6"
          columnClassName="space-y-6"
        >

          {filteredGallery.map((item) => (

            <div
              key={item.id}
              onClick={() => setSelectedImage(item)}
              className="group relative overflow-hidden rounded-3xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer"
            >

              <Image
                src={item.image}
                alt={item.title}
                width={600}
                height={600}
                className={`w-full object-cover transition-transform duration-700 group-hover:scale-110 ${
                  item.id % 3 === 0
                    ? "h-[500px]"
                    : item.id % 2 === 0
                    ? "h-[350px]"
                    : "h-[420px]"
                }`}
              />

              {/* Premium Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col items-center justify-center">

                <div className="w-16 h-16 rounded-full bg-white text-purple-700 flex items-center justify-center text-2xl shadow-xl mb-5 group-hover:scale-110 transition">

                  <FaEye />

                </div>

                <h3 className="text-2xl font-bold text-white text-center px-5">
                  {item.title}
                </h3>

                <p className="text-purple-200 mt-3 font-medium">
                  {item.category}
                </p>

                <span className="mt-5 px-5 py-2 rounded-full bg-white/20 backdrop-blur-md text-white text-sm">
                  Click to View
                </span>

              </div>

            </div>

          ))}

        </Masonry>

        {/* Lightbox */}
        <GalleryLightbox
          isOpen={selectedImage !== null}
          image={selectedImage?.image}
          title={selectedImage?.title}
          onClose={() => setSelectedImage(null)}
        />

      </div>
    </section>
  );
}