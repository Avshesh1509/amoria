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

    return sum + price * item.quantity;
  }, 0);

  return (
    <ProtectedRoute>
      <div className="max-w-6xl mx-auto px-6 py-10">

        <h1 className="text-4xl font-bold mb-8 text-purple-700">
          🛒 Shopping Cart
        </h1>

        {cartItems.length === 0 ? (
          <div className="text-center py-20">
            <h2 className="text-2xl font-semibold text-gray-500">
              Your cart is empty 😔
            </h2>
          </div>
        ) : (
          <>
            <div className="space-y-6">

              {cartItems.map((item, index) => (
                <div
                  key={item.id}
                  className="flex justify-between items-center bg-white rounded-2xl shadow-lg p-5"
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

                      {/* Quantity */}
                      <div className="flex items-center gap-3 mt-4">

                        <button
                          onClick={() => decreaseQuantity(item.id)}
                          className="w-8 h-8 bg-gray-200 rounded-full hover:bg-gray-300"
                        >
                          −
                        </button>

                        <span className="font-bold text-lg">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() => increaseQuantity(item.id)}
                          className="w-8 h-8 bg-gray-200 rounded-full hover:bg-gray-300"
                        >
                          +
                        </button>

                      </div>

                    </div>

                  </div>

                  <button
                    onClick={() => removeFromCart(index)}
                    className="bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600 transition"
                  >
                    Remove
                  </button>

                </div>
              ))}

            </div>

            <div className="mt-10 flex justify-between items-center">

              <button
                onClick={clearCart}
                className="bg-gray-800 text-white px-6 py-3 rounded-lg hover:bg-black transition"
              >
                Clear Cart
              </button>

              <div className="text-right">

                <h2 className="text-3xl font-bold text-purple-700 mb-4">
                  Total: ₹{total}
                </h2>

                <Link href="/checkout">
                  <button className="bg-purple-700 text-white px-8 py-3 rounded-lg hover:bg-purple-800 transition">
                    Proceed to Checkout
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