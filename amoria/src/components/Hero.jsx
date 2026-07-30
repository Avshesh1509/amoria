"use client";

import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="w-full overflow-hidden bg-white">

      <div
        className="
          mx-auto flex w-full max-w-7xl
          flex-col items-center
          gap-10
          px-5 py-10
          sm:px-8 sm:py-14
          md:flex-row md:gap-12 md:px-10 md:py-16
          lg:gap-20 lg:py-20
        "
      >

        {/* ================= LEFT CONTENT ================= */}

        <div
          className="
            w-full max-w-xl
            text-center
            md:text-left
          "
        >

          <p
            className="
              mb-3 text-sm font-semibold uppercase
              tracking-[0.2em] text-purple-600
              sm:text-base
            "
          >
            ✨ Handmade with Love
          </p>

          <h1
            className="
              text-4xl font-extrabold leading-[1.08]
              text-purple-700
              sm:text-5xl
              md:text-5xl
              lg:text-6xl
            "
          >
            Handmade
            <br />
            Resin Art
          </h1>

          <p
            className="
              mx-auto mt-5 max-w-lg
              text-base leading-7 text-gray-600
              sm:text-lg
              md:mx-0 md:mt-6
            "
          >
            Premium handmade resin products for your
            home, gifts, and custom orders.
          </p>

          {/* Features */}

          <div
            className="
              mt-6 flex flex-wrap
              justify-center gap-x-5 gap-y-2
              text-sm text-gray-600
              sm:text-base
              md:justify-start
            "
          >
            <span>✓ Premium Quality</span>
            <span>♥ Handmade</span>
            <span>🇮🇳 Made in India</span>
          </div>

          {/* Button */}

          <div
            className="
              mt-7 flex justify-center
              md:justify-start
            "
          >

            <Link
              href="/products"
              className="
                inline-flex items-center justify-center
                rounded-full
                bg-gradient-to-r
                from-purple-700 to-fuchsia-600
                px-7 py-3.5
                text-sm font-semibold text-white
                shadow-lg shadow-purple-200
                transition-all duration-300
                hover:-translate-y-1
                hover:shadow-xl
                sm:px-8 sm:py-4
                sm:text-base
              "
            >
              Shop Now →
            </Link>

          </div>

        </div>

        {/* ================= RIGHT IMAGE ================= */}

        <div
          className="
            relative w-full
            max-w-sm
            sm:max-w-md
            md:max-w-[430px]
            lg:max-w-[500px]
          "
        >

          {/* Glow */}

          <div
            className="
              absolute -inset-4
              rounded-[2rem]
              bg-purple-200/40
              blur-2xl
            "
          />

          {/* Image */}

          <div
            className="
              relative overflow-hidden
              rounded-[2rem]
              shadow-2xl
              ring-1 ring-purple-100
            "
          >

            <Image
              src="/image/hero2.jpg"
              alt="Handmade Resin Art"
              width={700}
              height={700}
              priority
              sizes="
                (max-width: 640px) 90vw,
                (max-width: 768px) 80vw,
                (max-width: 1024px) 45vw,
                500px
              "
              className="
                aspect-square
                w-full
                object-cover
                transition-transform
                duration-700
                hover:scale-105
              "
            />

          </div>

        </div>

      </div>

    </section>
  );
}