"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const { cartItems } = useCart();

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">

        {/* Logo */}
        <Link href="/">
          <h1 className="text-3xl font-bold text-purple-700 cursor-pointer">
            AMORIA
          </h1>
        </Link>

        {/* Menu */}
        <ul className="flex gap-8 text-lg font-medium">

          <Link href="/">
            <li className="cursor-pointer hover:text-purple-700 transition">
              Home
            </li>
          </Link>

          <li className="cursor-pointer hover:text-purple-700 transition">
            Shop
          </li>

          <li className="cursor-pointer hover:text-purple-700 transition">
            Gallery
          </li>

          <li className="cursor-pointer hover:text-purple-700 transition">
            Contact
          </li>

        </ul>

        {/* Right Side */}
        <div className="flex items-center gap-6">

          {/* Cart */}
          <Link href="/cart">
            <div className="relative cursor-pointer text-3xl">

              🛒

              {cartItems.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {cartItems.length}
                </span>
              )}

            </div>
          </Link>

          {/* Login */}
          <button className="bg-purple-700 text-white px-5 py-2 rounded-lg hover:bg-purple-800 transition">
            Login
          </button>

        </div>

      </div>
    </nav>
  );
}