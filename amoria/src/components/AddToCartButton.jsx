"use client";

import { useCart } from "@/context/CartContext";
import toast from "react-hot-toast";

export default function AddToCartButton({ product }) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);

    toast.success(`${product.name} added to cart 🛒`);
  };

  return (
    <button
      onClick={handleAddToCart}
      className="bg-gradient-to-r from-purple-600 to-pink-500 text-white px-8 py-4 rounded-xl font-semibold hover:scale-105 transition"
    >
      🛒 Add to Cart
    </button>
  );
}