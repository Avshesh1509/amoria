"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useSearch } from "@/context/SearchContext";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const router = useRouter();

  const [menuOpen, setMenuOpen] = useState(false);

  const { cartItems } = useCart();
  const { wishlistItems } = useWishlist();
  const { search, setSearch } = useSearch();

  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    setMenuOpen(false);
    router.push("/");
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 shadow-sm backdrop-blur-xl">

      {/* ================= DESKTOP + MOBILE HEADER ================= */}

      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* LOGO */}

        <Link
          href="/"
          onClick={closeMenu}
          className="shrink-0"
        >
          <h1 className="text-2xl font-extrabold tracking-tight text-purple-700 transition-transform duration-300 hover:scale-105 sm:text-3xl">
            AMORIA
          </h1>
        </Link>


        {/* ================= DESKTOP MENU ================= */}

        <ul className="hidden items-center gap-6 font-medium lg:flex">

          <li>
            <Link
              href="/"
              className="transition hover:text-purple-700"
            >
              Home
            </Link>
          </li>

          <li>
            <Link
              href="/about"
              className="transition hover:text-purple-700"
            >
              About
            </Link>
          </li>

          <li>
            <Link
              href="/products"
              className="transition hover:text-purple-700"
            >
              Shop
            </Link>
          </li>

          <li>
            <Link
              href="/gallery"
              className="transition hover:text-purple-700"
            >
              Gallery
            </Link>
          </li>

          <li>
            <Link
              href="/contact"
              className="transition hover:text-purple-700"
            >
              Contact
            </Link>
          </li>

          {user?.isAdmin && (
            <li>
              <Link
                href="/admin"
                className="font-semibold text-purple-700 transition hover:text-purple-900"
              >
                Admin
              </Link>
            </li>
          )}

        </ul>


        {/* ================= DESKTOP SEARCH ================= */}

        <div className="hidden w-full max-w-xs xl:block">

          <input
            type="text"
            placeholder="🔍 Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
          />

        </div>


        {/* ================= RIGHT SIDE ================= */}

        <div className="flex items-center gap-3 sm:gap-4">

          {/* WISHLIST */}

          <Link href="/wishlist">

            <div className="relative cursor-pointer text-2xl transition duration-300 hover:scale-110 sm:text-3xl">

              ❤️

              {wishlistItems.length > 0 && (
                <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-pink-500 text-[10px] font-bold text-white">
                  {wishlistItems.length}
                </span>
              )}

            </div>

          </Link>


          {/* CART */}

          <Link href="/cart">

            <div className="relative cursor-pointer text-2xl transition duration-300 hover:scale-110 sm:text-3xl">

              🛒

              {cartItems.length > 0 && (
                <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                  {cartItems.length}
                </span>
              )}

            </div>

          </Link>


          {/* DESKTOP AUTH */}

          <div className="hidden lg:block">

            {user ? (

              <div className="flex items-center gap-3">

                <Link href="/profile">

                  <span className="max-w-[150px] cursor-pointer truncate font-semibold text-purple-700 hover:underline">
                    👋 {user.name || user.email}
                  </span>

                </Link>

                <button
                  onClick={handleLogout}
                  className="rounded-xl bg-red-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-600"
                >
                  Logout
                </button>

              </div>

            ) : (

              <div className="flex items-center gap-2">

                <Link
                  href="/login"
                  className="rounded-xl bg-purple-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-800"
                >
                  Login
                </Link>

                <Link
                  href="/signup"
                  className="rounded-xl border-2 border-purple-700 px-5 py-2 text-sm font-semibold text-purple-700 transition hover:bg-purple-700 hover:text-white"
                >
                  Sign Up
                </Link>

              </div>

            )}

          </div>


          {/* ================= MOBILE MENU BUTTON ================= */}

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 bg-gray-50 text-2xl text-purple-700 transition hover:bg-purple-50 lg:hidden"
          >
            {menuOpen ? "✕" : "☰"}
          </button>

        </div>

      </div>


      {/* ================= MOBILE MENU ================= */}

      <div
        className={`overflow-hidden border-t border-gray-100 bg-white transition-all duration-300 lg:hidden ${
          menuOpen
            ? "max-h-[700px] opacity-100"
            : "max-h-0 opacity-0"
        }`}
      >

        <div className="px-5 pb-6 pt-4">

          {/* MOBILE SEARCH */}

          <div className="mb-5">

            <input
              type="text"
              placeholder="🔍 Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
            />

          </div>


          {/* MOBILE NAVIGATION */}

          <div className="space-y-1">

            <Link
              href="/"
              onClick={closeMenu}
              className="block rounded-xl px-4 py-3.5 font-medium text-gray-700 transition hover:bg-purple-50 hover:text-purple-700"
            >
              🏠 Home
            </Link>

            <Link
              href="/about"
              onClick={closeMenu}
              className="block rounded-xl px-4 py-3.5 font-medium text-gray-700 transition hover:bg-purple-50 hover:text-purple-700"
            >
              ✨ About
            </Link>

            <Link
              href="/products"
              onClick={closeMenu}
              className="block rounded-xl px-4 py-3.5 font-medium text-gray-700 transition hover:bg-purple-50 hover:text-purple-700"
            >
              🛍️ Shop
            </Link>

            <Link
              href="/gallery"
              onClick={closeMenu}
              className="block rounded-xl px-4 py-3.5 font-medium text-gray-700 transition hover:bg-purple-50 hover:text-purple-700"
            >
              🖼️ Gallery
            </Link>

            <Link
              href="/contact"
              onClick={closeMenu}
              className="block rounded-xl px-4 py-3.5 font-medium text-gray-700 transition hover:bg-purple-50 hover:text-purple-700"
            >
              📩 Contact
            </Link>

            {user?.isAdmin && (
              <Link
                href="/admin"
                onClick={closeMenu}
                className="block rounded-xl px-4 py-3.5 font-semibold text-purple-700 transition hover:bg-purple-50"
              >
                👑 Admin Panel
              </Link>
            )}

          </div>


          {/* MOBILE USER SECTION */}

          <div className="mt-5 border-t border-gray-100 pt-5">

            {user ? (

              <div className="space-y-3">

                <Link
                  href="/profile"
                  onClick={closeMenu}
                  className="block rounded-xl bg-purple-50 px-4 py-3.5 font-semibold text-purple-700"
                >
                  👋 {user.name || user.email}
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full rounded-xl bg-red-500 py-3.5 font-semibold text-white transition hover:bg-red-600"
                >
                  Logout
                </button>

              </div>

            ) : (

              <div className="grid grid-cols-2 gap-3">

                <Link
                  href="/login"
                  onClick={closeMenu}
                  className="rounded-xl bg-purple-700 py-3.5 text-center font-semibold text-white transition hover:bg-purple-800"
                >
                  Login
                </Link>

                <Link
                  href="/signup"
                  onClick={closeMenu}
                  className="rounded-xl border-2 border-purple-700 py-3 text-center font-semibold text-purple-700 transition hover:bg-purple-700 hover:text-white"
                >
                  Sign Up
                </Link>

              </div>

            )}

          </div>


          {/* MOBILE QUICK LINKS */}

          <div className="mt-5 flex justify-center gap-8 border-t border-gray-100 pt-5">

            <Link
              href="/wishlist"
              onClick={closeMenu}
              className="text-center"
            >
              <div className="text-2xl">❤️</div>
              <span className="text-xs text-gray-500">
                Wishlist
              </span>
            </Link>

            <Link
              href="/cart"
              onClick={closeMenu}
              className="text-center"
            >
              <div className="text-2xl">🛒</div>
              <span className="text-xs text-gray-500">
                Cart
              </span>
            </Link>

          </div>

        </div>

      </div>

    </nav>
  );
}