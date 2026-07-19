"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useSearch } from "@/context/SearchContext";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const { cartItems } = useCart();
  const { wishlistItems } = useWishlist();
  const { search, setSearch } = useSearch();
  const { user, logout } = useAuth();

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4 gap-6">

        {/* Logo */}
        <Link href="/">
          <h1 className="text-3xl font-extrabold text-purple-700 hover:scale-105 transition-transform">
            AMORIA
          </h1>
        </Link>

        {/* Menu */}
        <ul className="hidden md:flex gap-8 font-medium">

          <li>
            <Link href="/" className="hover:text-purple-700 transition">
              Home
            </Link>
          </li>

          <li>
            <Link href="/about" className="hover:text-purple-700 transition">
              About
            </Link>
          </li>

          <li>
            <Link href="/products" className="hover:text-purple-700 transition">
              Shop
            </Link>
          </li>

          <li>
            <Link href="/gallery" className="hover:text-purple-700 transition">
              Gallery
            </Link>
          </li>

          <li>
            <Link href="/contact" className="hover:text-purple-700 transition">
              Contact
            </Link>
          </li>

          {/* 👑 Admin Menu */}
          {user?.isAdmin && (
            <li>
              <Link
                href="/admin"
                className="text-purple-700 font-semibold hover:text-purple-900 transition"
              >
                Admin
              </Link>
            </li>
          )}

        </ul>

        {/* Search */}
        <div className="flex-1 max-w-md">
          <input
            type="text"
            placeholder="🔍 Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-purple-600 focus:outline-none"
          />
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-5">

          {/* Wishlist */}
          <Link href="/wishlist">
            <div className="relative text-3xl hover:scale-110 transition cursor-pointer">
              ❤️
              {wishlistItems.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-pink-500 text-white w-5 h-5 rounded-full text-xs flex items-center justify-center">
                  {wishlistItems.length}
                </span>
              )}
            </div>
          </Link>

          {/* Cart */}
          <Link href="/cart">
            <div className="relative text-3xl hover:scale-110 transition cursor-pointer">
              🛒
              {cartItems.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white w-5 h-5 rounded-full text-xs flex items-center justify-center">
                  {cartItems.length}
                </span>
              )}
            </div>
          </Link>

          {/* User */}
          {user ? (
            <div className="flex items-center gap-3">

              <Link href="/profile">
                <span className="font-semibold text-purple-700 hover:underline cursor-pointer">
                  👋 {user.name}
                </span>
              </Link>

              <button
                onClick={logout}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
              >
                Logout
              </button>

            </div>
          ) : (
            <div className="flex gap-3">

              <Link href="/login">
                <button className="bg-purple-700 text-white px-5 py-2 rounded-lg hover:bg-purple-800 transition">
                  Login
                </button>
              </Link>

              <Link href="/signup">
                <button className="border-2 border-purple-700 text-purple-700 px-5 py-2 rounded-lg hover:bg-purple-700 hover:text-white transition">
                  Sign Up
                </button>
              </Link>

            </div>
          )}

        </div>

      </div>
    </nav>
  );
}