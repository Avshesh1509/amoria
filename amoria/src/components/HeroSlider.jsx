"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const slides = [
  {
    id: "custom-resin-art",
    image: "/banner121.jpg",
    title: "Luxury Handmade Resin Art",
    subtitle:
      "Premium handcrafted resin creations for your home, gifts and custom orders.",
    badge: "✨ Premium Collection",
    button: "Shop Now",

    // CUSTOM RESIN ART PAGE
    link: "/products",
  },

  {
    id: "resin-tray",
    image: "/banner1321.jpg",
    title: "Custom Resin Gifts",
    subtitle:
      "Personalized resin gifts crafted with elegance and creativity.",
    badge: "🎁 Best Seller",
    button: "Explore",

    // PRODUCT PAGE
    link: "/custom-order",
  },

  {
    id: "resin-cover",
    image: "/banner156321.jpg",
    title: "Modern Home Decor",
    subtitle:
      "Luxury resin decor designed to transform every corner beautifully.",
    badge: "🔥 New Arrival",
    button: "View Collection",

    // PRODUCT PAGE
    link: "/products",
  },
];

export default function HeroSlider() {
  const router = useRouter();

  const [current, setCurrent] = useState(0);

  // ================= AUTO SLIDER =================

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) =>
        prev === slides.length - 1 ? 0 : prev + 1
      );
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  // ================= NEXT =================

  const nextSlide = () => {
    setCurrent((prev) =>
      prev === slides.length - 1 ? 0 : prev + 1
    );
  };

  // ================= PREVIOUS =================

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );
  };

  // ================= OPEN PAGE =================

  const openSlide = (link) => {
    router.push(link);
  };

  return (
    <section className="relative w-full max-w-7xl mx-auto px-3 sm:px-5 mt-3 sm:mt-8">

      {/* ================= HERO ================= */}

      <div
        className="
          relative
          h-[390px]
          sm:h-[470px]
          md:h-[520px]

          rounded-2xl
          sm:rounded-[30px]
          md:rounded-[35px]

          overflow-hidden
          shadow-2xl
          bg-white
        "
      >

 
        {/* ===================================================== */}

        {slides.map((slide, index) => (
          <div
            key={slide.id}
            onClick={() => {
              if (current === index) {
                openSlide(slide.link);
              }
            }}
            className={`
              absolute
              inset-0

              transition-opacity
              duration-700

              cursor-pointer

              ${
                current === index
                  ? "opacity-100 z-10"
                  : "opacity-0 z-0 pointer-events-none"
              }
            `}
          >

            {/* ================= BANNER IMAGE ================= */}

            <Image
              src={slide.image}
              alt={slide.title}
              fill
              priority={index === 0}
              sizes="100vw"
              className="object-cover"
            />

            {/* ================= OVERLAY ================= */}

            <div
              className="
                absolute
                inset-0
                bg-gradient-to-r
                from-black/55
                via-black/25
                to-transparent
              "
            />

            {/* ================= CONTENT ================= */}

            <div className="absolute inset-0 flex items-center">

              <div
                className="
                  w-full
                  px-10
                  sm:px-8
                  md:px-12
                  lg:px-16
                "
              >

                <div
                  className="
                    max-w-[560px]

                    mx-auto
                    md:mx-0

                    bg-black/25
                    backdrop-blur-xl

                    border
                    border-white/20

                    rounded-2xl
                    sm:rounded-[28px]
                    md:rounded-[30px]

                    p-4
                    sm:p-7
                    md:p-10

                    shadow-[0_15px_50px_rgba(0,0,0,0.35)]
                  "
                >

                  {/* ================= BADGE ================= */}

                  <span
                    className="
                      inline-flex
                      items-center

                      bg-gradient-to-r
                      from-purple-700
                      to-pink-500

                      text-white

                      px-3
                      sm:px-4
                      md:px-5

                      py-1.5
                      sm:py-2

                      rounded-full

                      text-[10px]
                      sm:text-xs
                      md:text-sm

                      font-semibold
                    "
                  >
                    {slide.badge}
                  </span>

                  {/* ================= TITLE ================= */}

                  <h1
                    className="
                      mt-3
                      sm:mt-5
                      md:mt-6

                      text-[23px]
                      leading-[1.1]

                      sm:text-3xl
                      md:text-5xl

                      font-extrabold
                      text-white

                      max-w-[500px]
                    "
                  >
                    {slide.title}
                  </h1>

                  {/* ================= SUBTITLE ================= */}

                  <p
                    className="
                      mt-2.5
                      sm:mt-4
                      md:mt-5

                      text-[11px]
                      leading-[1.45]

                      sm:text-sm
                      md:text-lg

                      text-gray-100

                      sm:leading-6
                      md:leading-8

                      max-w-[500px]
                    "
                  >
                    {slide.subtitle}
                  </p>

                  {/* ================= FEATURES ================= */}

                  <div
                    className="
                      flex
                      flex-wrap

                      gap-x-3
                      gap-y-1

                      sm:gap-3
                      md:gap-4

                      mt-3
                      sm:mt-5
                      md:mt-7

                      text-white

                      text-[10px]
                      sm:text-xs
                      md:text-sm
                    "
                  >
                    <div>✅ Premium Quality</div>

                    <div>❤️ Handmade</div>

                    <div>🇮🇳 Made in India</div>
                  </div>

                  {/* ================= BUTTON ================= */}

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openSlide(slide.link);
                    }}
                    className="
                      mt-4
                      sm:mt-6
                      md:mt-8

                      bg-gradient-to-r
                      from-purple-700
                      to-pink-500

                      text-white

                      font-semibold

                      px-5
                      sm:px-7
                      md:px-8

                      py-2
                      sm:py-3
                      md:py-4

                      rounded-lg
                      sm:rounded-xl

                      text-xs
                      sm:text-sm
                      md:text-base

                      shadow-xl

                      hover:scale-105

                      transition
                    "
                  >
                    {slide.button} →
                  </button>

                </div>

              </div>

            </div>

          </div>
        ))}

        {/* ===================================================== */}
        {/* LEFT ARROW */}
        {/* ===================================================== */}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            prevSlide();
          }}
          aria-label="Previous Slide"
          className="
            absolute
            left-2
            sm:left-4
            md:left-6

            top-1/2
            -translate-y-1/2

            z-40

            w-8
            h-8

            sm:w-10
            sm:h-10

            md:w-12
            md:h-12

            rounded-full

            bg-white/90
            hover:bg-white

            shadow-xl

            flex
            items-center
            justify-center

            transition-all

            hover:scale-110
          "
        >
          <FaChevronLeft
            className="
              text-purple-700
              text-xs
              sm:text-sm
              md:text-lg
            "
          />
        </button>

        {/* ===================================================== */}
        {/* RIGHT ARROW */}
        {/* ===================================================== */}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            nextSlide();
          }}
          aria-label="Next Slide"
          className="
            absolute
            right-2
            sm:right-4
            md:right-6

            top-1/2
            -translate-y-1/2

            z-40

            w-8
            h-8

            sm:w-10
            sm:h-10

            md:w-12
            md:h-12

            rounded-full

            bg-white/90
            hover:bg-white

            shadow-xl

            flex
            items-center
            justify-center

            transition-all

            hover:scale-110
          "
        >
          <FaChevronRight
            className="
              text-purple-700
              text-xs
              sm:text-sm
              md:text-lg
            "
          />
        </button>

        {/* ===================================================== */}
        {/* DOTS */}
        {/* ===================================================== */}

        <div
          className="
            absolute

            bottom-3
            sm:bottom-5
            md:bottom-7

            left-1/2
            -translate-x-1/2

            flex
            gap-1.5
            sm:gap-2

            z-40
          "
        >
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setCurrent(index);
              }}
              aria-label={`Go to slide ${index + 1}`}
              className={`
                transition-all
                duration-300

                ${
                  current === index
                    ? "w-7 h-2 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 sm:w-9 sm:h-2.5"
                    : "w-2 h-2 rounded-full bg-white/80 hover:bg-white sm:w-2.5 sm:h-2.5"
                }
              `}
            />
          ))}
        </div>

      </div>

    </section>
  );
}