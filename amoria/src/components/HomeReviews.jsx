"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function HomeReviews() {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    const allReviews =
      JSON.parse(localStorage.getItem("productReviews")) || {};

    const merged = Object.values(allReviews).flat();

    setReviews(merged.slice(0, 3));
  }, []);

  return (
    <section className="py-20 bg-gray-50">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-purple-700">
          Customer Reviews
        </h2>

        <p className="text-center text-gray-500 mt-3">
          Real reviews from our customers
        </p>

        {reviews.length === 0 ? (

          <div className="mt-14 bg-white rounded-3xl shadow-lg p-12 text-center">

            <div className="text-6xl mb-5">
              ⭐
            </div>

            <h3 className="text-3xl font-bold">
              No Reviews Yet
            </h3>

            <p className="text-gray-500 mt-4">
              Be the first customer to review our handmade resin products ❤️
            </p>

          </div>

        ) : (

          <div className="grid md:grid-cols-3 gap-8 mt-14">

            {reviews.map((review) => (

              <div
                key={review.id}
                className="bg-white rounded-3xl shadow-lg p-8 hover:shadow-xl transition"
              >

                <div className="flex justify-between">

                  <h3 className="text-xl font-bold">
                    {review.name}
                  </h3>

                  <span className="text-yellow-500">
                    {"⭐".repeat(review.rating)}
                  </span>

                </div>

                <p className="text-gray-600 mt-5">
                  {review.comment}
                </p>

                <p className="mt-5 text-green-600 text-sm font-semibold">
                  ✔ Verified Purchase
                </p>

              </div>

            ))}

          </div>

        )}

        <div className="text-center mt-12">

          <Link
            href="/products"
            className="bg-purple-700 text-white px-8 py-3 rounded-xl hover:bg-purple-800 transition"
          >
            View All Products
          </Link>

        </div>

      </div>

    </section>
  );
}