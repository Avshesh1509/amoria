"use client";

import Image from "next/image";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useWishlist } from "@/context/WishlistContext";

export default function WishlistPage() {
  const { wishlistItems, removeWishlist } = useWishlist();

  return (
    <ProtectedRoute>
      <div className="max-w-6xl mx-auto p-10">

        <h1 className="text-4xl font-bold mb-8 text-purple-700">
          ❤️ My Wishlist
        </h1>

        {wishlistItems.length === 0 ? (
          <div className="text-center py-20">
            <h2 className="text-2xl font-semibold text-gray-500">
              Your wishlist is empty 😔
            </h2>
          </div>
        ) : (
          <div className="space-y-6">

            {wishlistItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between bg-white shadow-lg rounded-2xl p-5"
              >
                <div className="flex items-center gap-5">

                  <Image
                    src={item.image}
                    alt={item.name}
                    width={120}
                    height={120}
                    className="rounded-xl object-cover"
                  />

                  <div>
                    <h2 className="text-2xl font-bold">
                      {item.name}
                    </h2>

                    <p className="text-gray-500 mt-2">
                      {item.category}
                    </p>

                    <p className="text-purple-700 font-bold text-xl mt-2">
                      {item.price}
                    </p>
                  </div>

                </div>

                <button
                  onClick={() => removeWishlist(item.id)}
                  className="bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600 transition"
                >
                  Remove
                </button>

              </div>
            ))}

          </div>
        )}

      </div>
    </ProtectedRoute>
  );
}