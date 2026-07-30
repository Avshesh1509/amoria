"use client";

import Image from "next/image";
import Link from "next/link";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const {
    cartItems,
    removeFromCart,
    clearCart,
    increaseQuantity,
    decreaseQuantity,
  } = useCart();

  const total = cartItems.reduce((sum, item) => {
    const price =
      typeof item.price === "string"
        ? Number(item.price.replace(/[₹,]/g, ""))
        : Number(item.price);

    return sum + price * (item.quantity || 1);
  }, 0);

  return (
    <ProtectedRoute>
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10">

        {/* ================= HEADER ================= */}

        <div className="mb-6 sm:mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-purple-700">
            🛒 Shopping Cart
          </h1>

          {cartItems.length > 0 && (
            <p className="text-gray-500 mt-2 text-sm sm:text-base">
              {cartItems.length}{" "}
              {cartItems.length === 1 ? "item" : "items"} in your cart
            </p>
          )}
        </div>

        {/* ================= EMPTY CART ================= */}

        {cartItems.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg text-center py-16 sm:py-20 px-5">
            <div className="text-6xl mb-5">
              🛒
            </div>

            <h2 className="text-xl sm:text-2xl font-semibold text-gray-500">
              Your cart is empty 😔
            </h2>

            <p className="text-gray-400 mt-2">
              Add some beautiful resin products to your cart.
            </p>

            <Link href="/products">
              <button
                className="mt-6 bg-purple-700 hover:bg-purple-800
                text-white px-6 py-3 rounded-xl
                font-semibold transition"
              >
                Continue Shopping
              </button>
            </Link>
          </div>
        ) : (
          <>
            {/* ================= PRODUCTS ================= */}

            <div className="space-y-4 sm:space-y-6">

              {cartItems.map((item, index) => {

                const price =
                  typeof item.price === "string"
                    ? Number(
                        item.price.replace(/[₹,]/g, "")
                      )
                    : Number(item.price);

                const itemTotal =
                  price * (item.quantity || 1);

                return (
                  <div
                    key={item.id}
                    className="
                      bg-white
                      rounded-2xl
                      shadow-lg
                      p-4
                      sm:p-5
                      flex
                      flex-col
                      sm:flex-row
                      sm:items-center
                      gap-4
                      sm:gap-5
                    "
                  >

                    {/* ================= PRODUCT INFO ================= */}

                    <div className="flex items-start gap-4 flex-1 min-w-0">

                      {/* Image */}

                      <div className="relative w-[90px] h-[90px] sm:w-[120px] sm:h-[120px] flex-shrink-0">

                        <Image
                          src={item.image}
                          alt={item.name || "Product"}
                          fill
                          sizes="(max-width: 640px) 90px, 120px"
                          className="rounded-xl object-cover"
                        />

                      </div>

                      {/* Details */}

                      <div className="min-w-0 flex-1">

                        <h2
                          className="
                            text-lg
                            sm:text-2xl
                            font-bold
                            text-gray-800
                            break-words
                          "
                        >
                          {item.name}
                        </h2>

                        <p className="text-gray-500 mt-1 text-sm sm:text-base">
                          {item.category}
                        </p>

                        {/* Price */}

                        <p className="text-purple-700 font-bold text-lg sm:text-xl mt-2">
                          ₹{price.toLocaleString("en-IN")}
                        </p>

                        {/* Quantity */}

                        <div className="flex items-center gap-3 mt-3 sm:mt-4">

                          <button
                            type="button"
                            onClick={() =>
                              decreaseQuantity(item.id)
                            }
                            className="
                              w-9
                              h-9
                              bg-gray-200
                              rounded-full
                              hover:bg-gray-300
                              active:scale-95
                              text-lg
                              font-bold
                              transition
                            "
                          >
                            −
                          </button>

                          <span className="font-bold text-lg min-w-[25px] text-center">
                            {item.quantity || 1}
                          </span>

                          <button
                            type="button"
                            onClick={() =>
                              increaseQuantity(item.id)
                            }
                            className="
                              w-9
                              h-9
                              bg-gray-200
                              rounded-full
                              hover:bg-gray-300
                              active:scale-95
                              text-lg
                              font-bold
                              transition
                            "
                          >
                            +
                          </button>

                        </div>

                      </div>

                    </div>

                    {/* ================= RIGHT SIDE ================= */}

                    <div
                      className="
                        flex
                        items-center
                        justify-between
                        sm:flex-col
                        sm:items-end
                        sm:justify-center
                        gap-3
                        border-t
                        sm:border-t-0
                        pt-3
                        sm:pt-0
                        w-full
                        sm:w-auto
                      "
                    >

                      {/* Item Total */}

                      <p className="font-bold text-gray-700 text-base sm:text-lg">
                        ₹{itemTotal.toLocaleString("en-IN")}
                      </p>

                      {/* Remove */}

                      <button
                        type="button"
                        onClick={() =>
                          removeFromCart(index)
                        }
                        className="
                          bg-red-500
                          hover:bg-red-600
                          active:scale-95
                          text-white
                          px-4
                          sm:px-5
                          py-2
                          rounded-lg
                          text-sm
                          sm:text-base
                          font-medium
                          transition
                        "
                      >
                        Remove
                      </button>

                    </div>

                  </div>
                );
              })}

            </div>

            {/* ================= BOTTOM SECTION ================= */}

            <div
              className="
                mt-8
                sm:mt-10
                bg-white
                rounded-2xl
                shadow-lg
                p-5
                sm:p-6
                flex
                flex-col
                md:flex-row
                md:justify-between
                md:items-center
                gap-6
              "
            >

              {/* Clear Cart */}

              <button
                type="button"
                onClick={clearCart}
                className="
                  w-full
                  md:w-auto
                  bg-gray-800
                  hover:bg-black
                  active:scale-[0.98]
                  text-white
                  px-6
                  py-3
                  rounded-xl
                  font-semibold
                  transition
                "
              >
                Clear Cart
              </button>

              {/* Total + Checkout */}

              <div className="w-full md:w-auto md:text-right">

                <div className="flex justify-between md:block items-center mb-4">

                  <span className="text-gray-600 text-base sm:text-lg">
                    Cart Total
                  </span>

                  <h2 className="text-2xl sm:text-3xl font-bold text-purple-700 md:mt-1">
                    ₹{total.toLocaleString("en-IN")}
                  </h2>

                </div>

                <Link
                  href="/checkout"
                  className="block w-full md:w-auto"
                >
                  <button
                    type="button"
                    className="
                      w-full
                      md:w-auto
                      bg-purple-700
                      hover:bg-purple-800
                      active:scale-[0.98]
                      text-white
                      px-8
                      py-3
                      rounded-xl
                      font-semibold
                      transition
                    "
                  >
                    Proceed to Checkout →
                  </button>
                </Link>

              </div>

            </div>

          </>
        )}

      </div>
    </ProtectedRoute>
  );
}