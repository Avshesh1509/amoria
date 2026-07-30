"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { FiCheckCircle } from "react-icons/fi";

export default function OrderSuccessPage() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/");
    }, 5000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-white to-pink-50 px-6">

      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white rounded-3xl shadow-2xl p-10 max-w-md w-full text-center"
      >

        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: "spring" }}
          className="flex justify-center mb-6"
        >
          <FiCheckCircle
            className="text-green-500"
            size={90}
          />
        </motion.div>

        <h1 className="text-3xl font-bold text-gray-800">
          Order Confirmed! 🎉
        </h1>

        <p className="text-gray-500 mt-4">
          Thank you for shopping with AMORIA.
        </p>

        <p className="text-gray-500 mt-2">
          Your order has been successfully placed.
        </p>

        <button
          onClick={() => router.push("/")}
          className="mt-8 w-full bg-purple-700 hover:bg-purple-800 text-white py-3 rounded-xl font-semibold transition"
        >
          Continue Shopping
        </button>

      </motion.div>

    </div>
  );
}