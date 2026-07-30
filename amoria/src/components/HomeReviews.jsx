"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { FaQuoteLeft, FaStar } from "react-icons/fa";

export default function HomeReviews() {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    try {
      const allReviews =
        JSON.parse(localStorage.getItem("productReviews")) || {};

      const merged = Object.values(allReviews)
        .flat()
        .filter((review) => review && review.comment);

      setReviews(merged.slice(0, 3));
    } catch (error) {
      console.error("Unable to load reviews:", error);
      setReviews([]);
    }
  }, []);

  return (
    <section className="relative py-16 sm:py-20 lg:py-28 bg-[#faf7f5] overflow-hidden">

      {/* ================= DECORATIONS ================= */}

      <Image
        src="/decorations/flower-top-left.png"
        alt=""
        width={220}
        height={220}
        className="
          absolute
          top-0
          left-0
          w-28
          sm:w-40
          lg:w-[220px]
          opacity-30
          sm:opacity-50
          lg:opacity-60
          pointer-events-none
          select-none
        "
      />

      <Image
        src="/decorations/flower-bottom-right.png"
        alt=""
        width={220}
        height={220}
        className="
          absolute
          bottom-0
          right-0
          w-28
          sm:w-40
          lg:w-[220px]
          opacity-30
          sm:opacity-50
          lg:opacity-60
          pointer-events-none
          select-none
        "
      />

      {/* Soft Background Glow */}

      <div className="absolute -top-24 right-1/4 w-64 h-64 bg-purple-200/20 rounded-full blur-3xl pointer-events-none" />

      <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-pink-200/20 rounded-full blur-3xl pointer-events-none" />

      {/* ================= MAIN CONTAINER ================= */}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">

        {/* ================= HEADING ================= */}

        <div className="text-center mb-10 sm:mb-14 lg:mb-16">

          <span
            className="
              inline-flex
              items-center
              gap-2
              px-4
              sm:px-5
              py-2
              rounded-full
              bg-purple-100
              text-purple-700
              text-xs
              sm:text-sm
              font-semibold
            "
          >
            ❤️ Loved By Customers
          </span>

          <h2
            className="
              mt-5
              sm:mt-6
              text-3xl
              sm:text-4xl
              lg:text-5xl
              font-extrabold
              text-gray-900
              leading-tight
            "
          >
            Customer Reviews
          </h2>

          <p
            className="
              mt-4
              sm:mt-5
              max-w-2xl
              mx-auto
              text-sm
              sm:text-base
              lg:text-lg
              text-gray-500
              leading-7
              sm:leading-8
              px-2
            "
          >
            Every review represents a customer who trusted Amoria
            to create something beautiful and memorable.
          </p>

        </div>

        {/* ================= EMPTY STATE ================= */}

        {reviews.length === 0 ? (

          <div
            className="
              bg-white
              rounded-2xl
              sm:rounded-3xl
              lg:rounded-[35px]
              shadow-[0_10px_40px_rgba(0,0,0,0.06)]
              border
              border-gray-100
              px-5
              sm:px-10
              lg:px-16
              py-12
              sm:py-16
              text-center
            "
          >

            <div
              className="
                w-16
                h-16
                sm:w-20
                sm:h-20
                mx-auto
                rounded-full
                bg-purple-100
                flex
                items-center
                justify-center
                text-3xl
                sm:text-4xl
                mb-5
                sm:mb-6
              "
            >
              ⭐
            </div>

            <h3
              className="
                text-2xl
                sm:text-3xl
                lg:text-4xl
                font-bold
                text-gray-900
              "
            >
              No Reviews Yet
            </h3>

            <p
              className="
                text-gray-500
                mt-3
                sm:mt-5
                text-sm
                sm:text-base
                lg:text-lg
                max-w-xl
                mx-auto
                leading-7
              "
            >
              Be the first customer to share your experience with Amoria.
            </p>

          </div>

        ) : (

          /* ================= REVIEW CARDS ================= */

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7 lg:gap-8">

            {reviews.map((review, index) => (

              <div
                key={review.id || index}
                className="
                  group
                  relative
                  bg-white
                  rounded-2xl
                  sm:rounded-3xl
                  border
                  border-gray-100
                  shadow-[0_8px_30px_rgba(0,0,0,0.06)]
                  hover:shadow-[0_18px_50px_rgba(0,0,0,0.12)]
                  hover:-translate-y-2
                  transition-all
                  duration-500
                  p-5
                  sm:p-7
                  lg:p-8
                "
              >

                {/* Quote */}

                <div
                  className="
                    w-10
                    h-10
                    sm:w-12
                    sm:h-12
                    rounded-xl
                    bg-purple-50
                    flex
                    items-center
                    justify-center
                    mb-5
                    sm:mb-6
                  "
                >
                  <FaQuoteLeft
                    className="
                      text-purple-300
                      text-lg
                      sm:text-xl
                    "
                  />
                </div>

                {/* ================= USER ================= */}

                <div className="flex items-center gap-3 sm:gap-4 mb-5">

                  <div
                    className="
                      w-12
                      h-12
                      sm:w-14
                      sm:h-14
                      flex-shrink-0
                      rounded-full
                      bg-gradient-to-r
                      from-purple-700
                      to-pink-500
                      text-white
                      flex
                      items-center
                      justify-center
                      text-lg
                      sm:text-xl
                      font-bold
                      shadow-md
                    "
                  >
                    {review.name?.charAt(0).toUpperCase() || "A"}
                  </div>

                  <div className="min-w-0">

                    <h3
                      className="
                        font-bold
                        text-base
                        sm:text-lg
                        text-gray-900
                        truncate
                      "
                    >
                      {review.name || "Amoria Customer"}
                    </h3>

                    <p
                      className="
                        text-green-600
                        text-xs
                        sm:text-sm
                        font-medium
                        mt-0.5
                      "
                    >
                      ✔ Verified Buyer
                    </p>

                  </div>

                </div>

                {/* ================= RATING ================= */}

                <div className="flex items-center gap-1 mb-4 sm:mb-5">

                  {[...Array(Math.min(Number(review.rating) || 0, 5))].map(
                    (_, index) => (
                      <FaStar
                        key={index}
                        className="
                          text-yellow-400
                          text-sm
                          sm:text-base
                        "
                      />
                    )
                  )}

                  <span className="ml-2 text-xs sm:text-sm text-gray-400">
                    {review.rating || 0}/5
                  </span>

                </div>

                {/* ================= COMMENT ================= */}

                <p
                  className="
                    text-gray-600
                    text-sm
                    sm:text-base
                    leading-7
                    sm:leading-8
                    line-clamp-4
                  "
                >
                  "{review.comment}"
                </p>

                {/* Bottom Accent */}

                <div
                  className="
                    absolute
                    bottom-0
                    left-5
                    right-5
                    sm:left-7
                    sm:right-7
                    h-1
                    rounded-full
                    bg-gradient-to-r
                    from-purple-700
                    to-pink-500
                    scale-x-0
                    group-hover:scale-x-100
                    transition-transform
                    duration-500
                    origin-left
                  "
                />

              </div>

            ))}

          </div>

        )}

        {/* ================= CTA ================= */}

        <div className="text-center mt-10 sm:mt-14 lg:mt-16">

          <Link
            href="/products"
            className="
              inline-flex
              items-center
              justify-center
              gap-2
              sm:gap-3

              w-full
              sm:w-auto

              bg-gradient-to-r
              from-purple-700
              to-pink-500

              hover:from-purple-800
              hover:to-pink-600

              text-white

              px-6
              sm:px-9

              py-3.5
              sm:py-4

              rounded-xl
              sm:rounded-2xl

              text-sm
              sm:text-base

              font-semibold

              shadow-lg
              hover:shadow-xl

              hover:-translate-y-1

              active:scale-[0.98]

              transition-all
              duration-300
            "
          >
            Explore Our Collection

            <span className="text-lg">
              →
            </span>

          </Link>

        </div>

      </div>

    </section>
  );
}