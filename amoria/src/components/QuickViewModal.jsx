"use client";

import Image from "next/image";
import AddToCartButton from "./AddToCartButton";
import WishlistButton from "./WishlistButton";

export default function QuickViewModal({
  product,
  isOpen,
  onClose,
}) {
  if (!isOpen || !product) return null;

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-5xl w-full relative overflow-hidden">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-3xl font-bold text-gray-500 hover:text-red-500 z-10"
        >
          ×
        </button>

        <div className="grid md:grid-cols-2 gap-8 p-8">

          {/* Image */}
          <div>
            <Image
              src={product.image}
              alt={product.name}
              width={600}
              height={600}
              className="rounded-2xl w-full h-auto object-cover"
            />
          </div>

          {/* Details */}
          <div className="flex flex-col justify-center">

            <span className="inline-block bg-purple-700 text-white px-4 py-1 rounded-full text-sm w-fit">
              {product.category}
            </span>

            <h2 className="text-4xl font-bold mt-4">
              {product.name}
            </h2>

            <p className="text-3xl text-purple-700 font-bold mt-4">
              {product.price}
            </p>

            <p className="text-gray-600 mt-6 leading-8">
              {product.description}
            </p>

            <div className="flex items-center gap-4 mt-8">
              <AddToCartButton product={product} />
              <WishlistButton product={product} />
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}