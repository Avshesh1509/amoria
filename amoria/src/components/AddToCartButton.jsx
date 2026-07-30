"use client";

import { useCart } from "@/context/CartContext";
import toast from "react-hot-toast";

export default function AddToCartButton({ product }) {
  const { addToCart, cartItems } = useCart();

  // Product stock
  const stock = Number(product?.stock ?? 0);

  // Find product in cart
  const cartItem = cartItems.find(
    (item) => item.id === product.id
  );

  const currentQuantity = Number(
    cartItem?.quantity ?? 0
  );

  // Stock conditions
  const isOutOfStock = stock <= 0;
  const isLimitReached =
    stock > 0 && currentQuantity >= stock;

  // ==========================================
  // ADD TO CART
  // ==========================================

  const handleAddToCart = () => {
    // Out of stock
    if (isOutOfStock) {
      toast.error(
        "This product is currently out of stock ❌"
      );
      return;
    }

    // Stock limit
    if (isLimitReached) {
      toast.error(
        `Only ${stock} item${
          stock > 1 ? "s" : ""
        } available`
      );
      return;
    }

    // Add product
    addToCart(product);

    toast.success(
      `${product.name} added to cart 🛒`
    );
  };

  // ==========================================
  // OUT OF STOCK BUTTON
  // ==========================================

  if (isOutOfStock) {
    return (
      <button
        type="button"
        disabled
        className="
          flex
          items-center
          justify-center
          gap-1

          bg-gray-300
          text-gray-600

          font-semibold

          text-[9px]
          sm:text-sm

          px-2
          sm:px-4

          py-1.5
          sm:py-2.5

          rounded-md
          sm:rounded-xl

          cursor-not-allowed

          whitespace-nowrap
        "
      >
        <span className="text-[11px] sm:text-base">
          ❌
        </span>

        <span>
          Out of Stock
        </span>
      </button>
    );
  }

  // ==========================================
  // STOCK LIMIT REACHED
  // ==========================================

  if (isLimitReached) {
    return (
      <button
        type="button"
        disabled
        className="
          flex
          items-center
          justify-center
          gap-1

          bg-orange-100
          text-orange-700

          border
          border-orange-300

          font-semibold

          text-[9px]
          sm:text-sm

          px-2
          sm:px-4

          py-1.5
          sm:py-2.5

          rounded-md
          sm:rounded-xl

          cursor-not-allowed

          whitespace-nowrap
        "
      >
        <span className="text-[11px] sm:text-base">
          ⚠️
        </span>

        <span>
          Stock Limit
        </span>
      </button>
    );
  }

  // ==========================================
  // NORMAL ADD TO CART
  // ==========================================

  return (
    <button
      type="button"
      onClick={handleAddToCart}
      className="
        flex
        items-center
        justify-center
        gap-1

        bg-gradient-to-r
        from-purple-700
        to-pink-500

        text-white
        font-semibold

        text-[9px]
        sm:text-sm

        px-2
        sm:px-4

        py-1.5
        sm:py-2.5

        rounded-md
        sm:rounded-xl

        shadow-md

        hover:shadow-lg

        active:scale-95

        transition-all
        duration-200

        whitespace-nowrap
      "
    >
      <span className="text-[11px] sm:text-base">
        🛒
      </span>

      <span>
        Add to Cart
      </span>
    </button>
  );
}