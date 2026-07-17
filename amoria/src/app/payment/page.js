"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import toast from "react-hot-toast";

export default function PaymentPage() {
  const router = useRouter();

  const { cartItems, clearCart } = useCart();
  const { user } = useAuth();

  const [paymentMethod, setPaymentMethod] = useState("COD");

  const total = cartItems.reduce(
    (sum, item) =>
      sum + Number(item.price.replace(/[₹,]/g, "")) * (item.quantity || 1),
    0
  );

  const handlePlaceOrder = () => {
    if (cartItems.length === 0) {
      toast.error("Your cart is empty!");
      return;
    }

    const shippingAddress =
      JSON.parse(localStorage.getItem("shippingAddress")) || {};

    const orders =
      JSON.parse(localStorage.getItem("orders")) || [];

    const newOrder = {
      id: Date.now(),

      // User Details
      userId: user?.id || null,
      userName: user?.name || "Guest",
      userEmail: user?.email || "",

      // Order
      items: cartItems,
      shippingAddress,
      paymentMethod,
      total,
      status: "Order Placed",
      date: new Date().toLocaleString(),
    };

    orders.push(newOrder);

    localStorage.setItem(
      "orders",
      JSON.stringify(orders)
    );

    clearCart();

    toast.success("Order Placed Successfully 🎉");

    setTimeout(() => {
      router.push("/order-success");
    }, 1200);
  };

  return (
    <ProtectedRoute>
      <div className="max-w-6xl mx-auto px-6 py-10">

        <h1 className="text-4xl font-bold text-purple-700 mb-10">
          Payment
        </h1>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Payment Method */}

          <div className="bg-white rounded-2xl shadow-lg p-8">

            <h2 className="text-2xl font-bold mb-6">
              Select Payment Method
            </h2>

            <div className="space-y-5">

              <label className="flex items-center gap-3 border rounded-xl p-4 cursor-pointer">

                <input
                  type="radio"
                  checked={paymentMethod === "COD"}
                  onChange={() => setPaymentMethod("COD")}
                />

                Cash on Delivery

              </label>

              <label className="flex items-center gap-3 border rounded-xl p-4 cursor-pointer">

                <input
                  type="radio"
                  checked={paymentMethod === "Online"}
                  onChange={() => setPaymentMethod("Online")}
                />

                Online Payment (Demo)

              </label>

            </div>

          </div>

          {/* Summary */}

          <div className="bg-white rounded-2xl shadow-lg p-8">

            <h2 className="text-2xl font-bold mb-6">
              Order Summary
            </h2>

            <div className="space-y-4">

              {cartItems.map((item) => (

                <div
                  key={item.id}
                  className="flex justify-between"
                >

                  <span>
                    {item.name}

                    {item.quantity > 1 &&
                      ` × ${item.quantity}`}

                  </span>

                  <span>

                    ₹
                    {Number(
                      item.price.replace(/[₹,]/g, "")
                    ) * (item.quantity || 1)}

                  </span>

                </div>

              ))}

            </div>

            <hr className="my-6" />

            <div className="flex justify-between text-2xl font-bold text-purple-700">

              <span>Total</span>

              <span>₹{total}</span>

            </div>

            <button
              onClick={handlePlaceOrder}
              className="w-full mt-8 bg-purple-700 text-white py-3 rounded-xl hover:bg-purple-800 transition"
            >
              Place Order
            </button>

          </div>

        </div>

      </div>
    </ProtectedRoute>
  );
}