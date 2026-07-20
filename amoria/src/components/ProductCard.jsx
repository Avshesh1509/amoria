"use client";

import Image from "next/image";
import Link from "next/link";
import { FaEye } from "react-icons/fa";

import AddToCartButton from "./AddToCartButton";
import WishlistButton from "./WishlistButton";
import ProductRating from "./ProductRating";

export default function ProductCard({
  id,
  image,
  name,
  description,
  category,
  price,
  badge,
  rating,
  view,
  onQuickView,
}) {
  const shortDescription =
    description?.length > 80
      ? description.substring(0, 80) + "..."
      : description;

  return (
    <div
      className={`relative group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 ${
        view === "list" ? "flex flex-col md:flex-row" : ""
      }`}
    >
      {/* IMAGE */}
      <div
        className={
          view === "list"
            ? "md:w-80 flex-shrink-0 relative overflow-hidden"
            : "relative overflow-hidden"
        }
      >
        <Link
          href={`/products/${id}`}
          className="block relative z-20"
          onClick={() => {
            console.log("Clicked");
            console.log("ID =", id);
            console.log("LINK =", `/products/${id}`);
          }}
        >
          <Image
            src={image}
            alt={name}
            width={500}
            height={500}
            unoptimized
            className={`object-cover transition-transform duration-500 group-hover:scale-110 ${
              view === "list"
                ? "w-full h-72 md:h-full"
                : "w-full h-72"
            }`}
          />
        </Link>

        {/* Category */}
        <div className="absolute top-3 left-3 flex flex-col gap-2 z-30">
          <span className="bg-purple-700 text-white text-xs px-3 py-1 rounded-full">
            {category}
          </span>

          {badge && (
            <span
              className={`text-white text-xs px-3 py-1 rounded-full ${
                badge === "Best Seller"
                  ? "bg-orange-500"
                  : "bg-green-600"
              }`}
            >
              {badge}
            </span>
          )}
        </div>

        {/* Overlay (Click Block nahi karega) */}
        <div className="pointer-events-none absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition duration-300"></div>

        {/* Quick View */}
        <button
          type="button"
          onClick={() =>
            onQuickView?.({
              id,
              image,
              name,
              description,
              category,
              price,
              badge,
              rating,
            })
          }
          className="absolute bottom-4 left-1/2 -translate-x-1/2 z-40 bg-white text-purple-700 px-5 py-2 rounded-full shadow-lg flex items-center gap-2 opacity-0 group-hover:opacity-100 hover:bg-purple-700 hover:text-white transition-all duration-300"
        >
          <FaEye />
          Quick View
        </button>
      </div>

      {/* CONTENT */}
      <div
        className={`p-6 flex flex-col justify-between ${
          view === "list" ? "flex-1" : ""
        }`}
      >
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            {name}
          </h2>

          <p className="text-gray-600 mt-3 leading-7">
            {shortDescription}
          </p>

          <div className="mt-4">
            <p className="text-2xl font-bold text-purple-700">
              {price}
            </p>

            <div className="mt-2">
              <ProductRating productId={id} />
            </div>
          </div>
        </div>

        <div className="flex justify-between items-center mt-6">
          <WishlistButton
            product={{
              id,
              image,
              name,
              description,
              category,
              price,
            }}
          />

          <AddToCartButton
            product={{
              id,
              image,
              name,
              description,
              category,
              price,
            }}
          />
        </div>
      </div>
    </div>
  );
}