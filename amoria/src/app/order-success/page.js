"use client";

import Link from "next/link";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function OrderSuccessPage() {
  const orderId = "#" + Date.now().toString().slice(-6);

  return (
    <ProtectedRoute>
      <div className="min-h-screen flex items-center justify-center bg-gray-100 px-6">

        <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-xl w-full text-center">

          <div className="text-7xl mb-6">
            🎉
          </div>

          <h1 className="text-4xl font-bold text-green-600">
            Order Placed Successfully!
          </h1>

          <p className="text-gray-600 mt-4 text-lg">
            Thank you for shopping with
            <span className="font-bold text-purple-700">
              {" "}AMORIA
            </span>
          </p>

          <div className="mt-8 bg-purple-50 rounded-xl p-5">

            <h2 className="text-lg font-semibold text-gray-700">
              Order ID
            </h2>

            <p className="text-3xl font-bold text-purple-700 mt-2">
              {orderId}
            </p>

          </div>

          <div className="flex flex-col md:flex-row gap-4 mt-10">

            <Link href="/" className="flex-1">
              <button className="w-full bg-purple-700 text-white py-3 rounded-xl hover:bg-purple-800 transition">
                Continue Shopping
              </button>
            </Link>

            <Link href="/orders" className="flex-1">
              <button className="w-full border-2 border-purple-700 text-purple-700 py-3 rounded-xl hover:bg-purple-700 hover:text-white transition">
                View Orders
              </button>
            </Link>

          </div>

        </div>

      </div>
    </ProtectedRoute>
  );
}