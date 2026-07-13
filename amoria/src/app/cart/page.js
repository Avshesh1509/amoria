"use client";

import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { cartItems } = useCart();

  return (
    <div className="max-w-6xl mx-auto p-10">
      <h1 className="text-4xl font-bold mb-8">
        🛒 Shopping Cart
      </h1>

      {cartItems.length === 0 ? (
        <h2 className="text-xl text-gray-500">
          Your cart is empty.
        </h2>
      ) : (
        <div className="space-y-6">
          {cartItems.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-6 border rounded-xl p-5 shadow"
            >
              <img
                src={item.images[0]}
                alt={item.name}
                className="w-28 h-28 object-cover rounded-lg"
              />

              <div>
                <h2 className="text-2xl font-bold">{item.name}</h2>

                <p className="text-purple-700 font-semibold mt-2">
                  {item.price}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}