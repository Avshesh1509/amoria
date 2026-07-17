"use client";

import Image from "next/image";
import { FaTimes } from "react-icons/fa";

export default function GalleryLightbox({
  image,
  title,
  isOpen,
  onClose,
}) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/90 z-[9999] flex items-center justify-center p-6"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        className="absolute top-6 right-6 text-white text-3xl hover:text-red-400 transition"
      >
        <FaTimes />
      </button>

      <div
        className="relative max-w-5xl w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <Image
          src={image}
          alt={title}
          width={1200}
          height={900}
          className="rounded-2xl w-full max-h-[85vh] object-contain"
        />

        <h2 className="text-center text-white text-2xl font-bold mt-6">
          {title}
        </h2>
      </div>
    </div>
  );
}