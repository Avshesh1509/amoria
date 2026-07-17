"use client";

import { useState } from "react";
import toast from "react-hot-toast";

export default function Newsletter() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!email.includes("@")) {
      toast.error("Please enter a valid email address.");
      return;
    }

    toast.success("🎉 Thank you for subscribing!");

    setEmail("");
  };

  return (
    <section className="py-20 bg-gradient-to-r from-purple-700 via-purple-600 to-pink-500">

      <div className="max-w-5xl mx-auto px-6">

        <div className="bg-white rounded-3xl shadow-2xl p-10 md:p-14 text-center">

          <span className="inline-block bg-purple-100 text-purple-700 px-4 py-2 rounded-full font-semibold">
            📩 Newsletter
          </span>

          <h2 className="text-5xl font-bold mt-6 text-gray-800">
            Stay Updated
          </h2>

          <p className="text-gray-500 mt-5 text-lg">
            Subscribe today and get
            <span className="font-bold text-purple-700">
              {" "}
              10% OFF{" "}
            </span>
            on your first order.
          </p>

          <form
            onSubmit={handleSubscribe}
            className="mt-10 flex flex-col md:flex-row gap-4"
          >

            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 border-2 border-gray-200 rounded-xl px-6 py-4 text-lg focus:outline-none focus:border-purple-600"
              required
            />

            <button
              type="submit"
              className="bg-gradient-to-r from-purple-600 to-pink-500 text-white px-8 py-4 rounded-xl font-semibold hover:scale-105 transition duration-300"
            >
              Subscribe
            </button>

          </form>

        </div>

      </div>

    </section>
  );
}