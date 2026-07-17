"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";

export default function ProfilePage() {
  const { user, logout } = useAuth();

  return (
    <ProtectedRoute>
      <div className="max-w-5xl mx-auto px-6 py-10">

        <h1 className="text-4xl font-bold text-purple-700 mb-10">
          👤 My Profile
        </h1>

        <div className="bg-white shadow-xl rounded-3xl p-8">

          <div className="flex flex-col md:flex-row items-center gap-8">

            <div className="w-32 h-32 rounded-full bg-purple-100 flex items-center justify-center text-6xl">
              👤
            </div>

            <div className="flex-1">

              <h2 className="text-3xl font-bold">
                {user?.name}
              </h2>

              <p className="text-gray-500 mt-2">
                📧 {user?.email}
              </p>

              <p className="text-gray-500 mt-2">
                📱 {user?.phone || "Not Added"}
              </p>

              <p className="text-gray-500 mt-2">
                🏠 {user?.address || "Not Added"}
              </p>

              <div className="flex flex-wrap gap-4 mt-6">

                <Link href="/profile/edit">
                  <button className="bg-purple-700 text-white px-6 py-3 rounded-xl hover:bg-purple-800 transition">
                    ✏️ Edit Profile
                  </button>
                </Link>

                <button
                  onClick={logout}
                  className="bg-red-500 text-white px-6 py-3 rounded-xl hover:bg-red-600 transition"
                >
                  Logout
                </button>

              </div>

            </div>

          </div>

        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-10">

          <Link href="/orders">
            <div className="bg-white shadow-lg rounded-2xl p-8 text-center hover:shadow-xl transition cursor-pointer">
              <div className="text-5xl mb-4">📦</div>
              <h2 className="text-2xl font-bold">
                My Orders
              </h2>
            </div>
          </Link>

          <Link href="/wishlist">
            <div className="bg-white shadow-lg rounded-2xl p-8 text-center hover:shadow-xl transition cursor-pointer">
              <div className="text-5xl mb-4">❤️</div>
              <h2 className="text-2xl font-bold">
                Wishlist
              </h2>
            </div>
          </Link>

          <Link href="/cart">
            <div className="bg-white shadow-lg rounded-2xl p-8 text-center hover:shadow-xl transition cursor-pointer">
              <div className="text-5xl mb-4">🛒</div>
              <h2 className="text-2xl font-bold">
                Cart
              </h2>
            </div>
          </Link>

        </div>

      </div>
    </ProtectedRoute>
  );
}