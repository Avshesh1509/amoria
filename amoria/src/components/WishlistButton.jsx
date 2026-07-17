"use client";

import { useWishlist } from "@/context/WishlistContext";
import toast from "react-hot-toast";

export default function WishlistButton({ product }) {
  const {
    wishlistItems,
    toggleWishlist,
  } = useWishlist();

  const isInWishlist = wishlistItems.some(
    (item) => item.id === product.id
  );

  const handleClick = () => {
    toggleWishlist(product);

    if (isInWishlist) {
      toast.success("Removed from Wishlist 💔");
    } else {
      toast.success("Added to Wishlist ❤️");
    }
  };

  return (
    <button
      onClick={handleClick}
      className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl transition-all duration-300 hover:scale-110 active:scale-95 ${
        isInWishlist
          ? "bg-red-500 text-white"
          : "bg-gray-100 hover:bg-red-100"
      }`}
    >
      {isInWishlist ? "❤️" : "🤍"}
    </button>
  );
}