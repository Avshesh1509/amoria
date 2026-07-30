"use client";

import Image from "next/image";
import Link from "next/link";
import {
  FaCheckCircle,
  FaArrowRight,
  FaPalette,
  FaGift,
} from "react-icons/fa";

export default function CustomResinCTA() {
  return (
    <section className="relative py-10 sm:py-16 lg:py-24 bg-[#faf7f5] overflow-hidden">

      {/* ================= DECORATIONS ================= */}

      <Image
        src="/decorations/flower-top-left.png"
        alt=""
        width={260}
        height={260}
        className="absolute top-0 left-0 w-28 sm:w-40 lg:w-[260px] opacity-50 lg:opacity-70 pointer-events-none select-none"
      />

      <Image
        src="/decorations/flower-bottom-right.png"
        alt=""
        width={260}
        height={260}
        className="absolute bottom-0 right-0 w-28 sm:w-40 lg:w-[260px] opacity-50 lg:opacity-70 pointer-events-none select-none"
      />

      {/* Blur Circles */}

      <div className="absolute -top-32 -left-20 w-80 h-80 rounded-full bg-purple-200/30 blur-[120px]" />

      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-pink-200/30 blur-[120px]" />

      {/* ================= MAIN CONTAINER ================= */}

      <div className="relative max-w-7xl mx-auto px-2 sm:px-4 lg:px-6">

        {/* ================= GLASS CARD ================= */}

        <div className="overflow-hidden rounded-[24px] sm:rounded-[32px] lg:rounded-[40px] border border-white/40 bg-white/70 backdrop-blur-xl shadow-[0_20px_80px_rgba(0,0,0,0.08)]">

          {/* ================= ALWAYS 2 COLUMNS ================= */}

          <div className="grid grid-cols-2 items-center">

            {/* ================= LEFT CONTENT ================= */}

            <div className="p-4 sm:p-7 lg:p-16">

              {/* Badge */}

              <span className="inline-flex items-center gap-1 sm:gap-2 bg-purple-100 text-purple-700 px-2.5 sm:px-4 lg:px-5 py-1.5 sm:py-2 rounded-full font-semibold text-[8px] sm:text-xs lg:text-base">

                <FaGift className="text-[9px] sm:text-xs lg:text-base" />

                Made Just For You

              </span>

              {/* Heading */}

              <h2 className="mt-4 sm:mt-6 lg:mt-8 text-xl sm:text-3xl lg:text-6xl font-extrabold leading-tight text-gray-900">

                Create Your
                <br />

                <span className="bg-gradient-to-r from-purple-700 to-pink-500 bg-clip-text text-transparent">
                  Dream Resin Art
                </span>

              </h2>

              {/* Description */}

              <p className="mt-3 sm:mt-5 lg:mt-8 text-[9px] sm:text-sm lg:text-lg leading-4 sm:leading-6 lg:leading-9 text-gray-600">

                Turn your memories into beautiful handmade resin creations.

                Every artwork is individually crafted with premium resin,

                real dried flowers and elegant finishing to create a

                timeless keepsake you'll cherish forever.

              </p>

              {/* ================= FEATURES ================= */}

              <div className="grid grid-cols-2 gap-2 sm:gap-4 lg:gap-5 mt-5 sm:mt-7 lg:mt-10">

                {/* Feature 1 */}

                <div className="flex items-center gap-1.5 sm:gap-2 lg:gap-3">

                  <FaCheckCircle className="text-purple-700 text-[10px] sm:text-sm lg:text-xl flex-shrink-0" />

                  <span className="text-[8px] sm:text-xs lg:text-base text-gray-700 font-medium">
                    Upload Your Photo
                  </span>

                </div>

                {/* Feature 2 */}

                <div className="flex items-center gap-1.5 sm:gap-2 lg:gap-3">

                  <FaPalette className="text-purple-700 text-[10px] sm:text-sm lg:text-xl flex-shrink-0" />

                  <span className="text-[8px] sm:text-xs lg:text-base text-gray-700 font-medium">
                    Choose Colors
                  </span>

                </div>

                {/* Feature 3 */}

                <div className="flex items-center gap-1.5 sm:gap-2 lg:gap-3">

                  <FaCheckCircle className="text-purple-700 text-[10px] sm:text-sm lg:text-xl flex-shrink-0" />

                  <span className="text-[8px] sm:text-xs lg:text-base text-gray-700 font-medium">
                    Add Names & Date
                  </span>

                </div>

                {/* Feature 4 */}

                <div className="flex items-center gap-1.5 sm:gap-2 lg:gap-3">

                  <FaGift className="text-purple-700 text-[10px] sm:text-sm lg:text-xl flex-shrink-0" />

                  <span className="text-[8px] sm:text-xs lg:text-base text-gray-700 font-medium">
                    Handmade in India
                  </span>

                </div>

              </div>

              {/* ================= BUTTON ================= */}

              <Link
                href="/custom-order"
                className="group inline-flex items-center gap-1.5 sm:gap-2 lg:gap-3 mt-6 sm:mt-8 lg:mt-12 px-3 sm:px-5 lg:px-8 py-2 sm:py-3 lg:py-4 rounded-lg sm:rounded-xl lg:rounded-2xl bg-gradient-to-r from-purple-700 to-pink-500 text-white font-semibold text-[8px] sm:text-xs lg:text-base shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
              >

                Order Custom Now

                <FaArrowRight className="text-[8px] sm:text-xs lg:text-base group-hover:translate-x-1 transition-transform duration-300" />

              </Link>

            </div>

            {/* ================= RIGHT IMAGE ================= */}

            <div className="relative p-2 sm:p-4 lg:p-8">

              <div className="relative overflow-hidden rounded-[16px] sm:rounded-[24px] lg:rounded-[32px] shadow-2xl group">

                <Image
                  src="/image/custom-banner11.jpg"
                  alt="Custom Resin Art"
                  width={900}
                  height={700}
                  priority
                  className="w-full h-[260px] sm:h-[380px] lg:h-[520px] object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Image Overlay */}

                <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}