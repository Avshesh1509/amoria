"use client";

import Image from "next/image";
import Link from "next/link";
import {
  FaPalette,
  FaGem,
  FaGift,
  FaShippingFast,
  FaPaintBrush,
  FaHeart,
} from "react-icons/fa";

const features = [
  {
    icon: <FaPalette />,
    title: "Handmade with Love",
    text: "Every resin creation is individually handcrafted with precision and passion.",
  },
  {
    icon: <FaGem />,
    title: "Premium Materials",
    text: "Crystal-clear resin, durable pigments and premium finishing in every product.",
  },
  {
    icon: <FaGift />,
    title: "Perfect for Gifting",
    text: "Beautiful personalized gifts for birthdays, anniversaries and special occasions.",
  },
  {
    icon: <FaPaintBrush />,
    title: "Fully Customizable",
    text: "Choose your colors, flowers, names, photos and unique design preferences.",
  },
  {
    icon: <FaShippingFast />,
    title: "Safe Packaging",
    text: "Every artwork is securely packed to ensure it reaches you safely.",
  },
  {
    icon: <FaHeart />,
    title: "Made with Passion",
    text: "Every resin piece is created with creativity, care and attention to detail.",
  },
];

export default function WhyCustomersLove() {
  return (
    <section className="relative py-16 sm:py-20 md:py-28 bg-[#faf7f5] overflow-hidden">

      {/* Decorations */}

      <Image
        src="/decorations/gold-top-left.png"
        alt=""
        width={170}
        height={170}
        className="
          absolute
          top-0
          left-0
          w-24
          sm:w-32
          md:w-[170px]
          opacity-25
          sm:opacity-30
          pointer-events-none
        "
      />

      <Image
        src="/decorations/flower-bottom-right.png"
        alt=""
        width={180}
        height={180}
        className="
          absolute
          bottom-0
          right-0
          w-28
          sm:w-36
          md:w-[180px]
          opacity-20
          sm:opacity-25
          pointer-events-none
        "
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">

        {/* ================= HEADING ================= */}

        <div className="text-center">

          <span
            className="
              inline-block
              bg-purple-100
              text-purple-700
              px-3
              sm:px-5
              py-1.5
              sm:py-2
              rounded-full
              text-xs
              sm:text-sm
              font-semibold
            "
          >
            💜 Why Customers Love Amoria
          </span>

          <h2
            className="
              text-3xl
              sm:text-4xl
              md:text-5xl
              font-extrabold
              mt-5
              sm:mt-6
              text-gray-900
              leading-tight
            "
          >
            Crafted For Beautiful
            <br />
            Moments
          </h2>

          <p
            className="
              text-gray-500
              text-sm
              sm:text-base
              md:text-lg
              max-w-2xl
              mx-auto
              mt-4
              sm:mt-6
              leading-6
              sm:leading-8
            "
          >
            Every resin artwork is designed to be unique, elegant and memorable.
            We focus on premium craftsmanship, customization and lasting quality.
          </p>

        </div>

        {/* ================= FEATURES ================= */}

        <div
          className="
            grid
            grid-cols-2
            md:grid-cols-3
            gap-3
            sm:gap-5
            md:gap-8
            mt-12
            sm:mt-16
            md:mt-20
          "
        >

          {features.map((item, index) => (

            <div
              key={index}
              className="
                group
                bg-white
                rounded-xl
                sm:rounded-2xl
                md:rounded-[32px]

                shadow-[0_4px_18px_rgba(0,0,0,0.06)]
                hover:shadow-2xl

                p-3
                sm:p-5
                md:p-8

                hover:-translate-y-1
                md:hover:-translate-y-3

                transition-all
                duration-500
              "
            >

              {/* ICON */}

              <div
                className="
                  w-10
                  h-10
                  sm:w-14
                  sm:h-14
                  md:w-20
                  md:h-20

                  rounded-full

                  bg-gradient-to-br
                  from-purple-100
                  to-pink-100

                  flex
                  items-center
                  justify-center

                  text-purple-700

                  text-lg
                  sm:text-2xl
                  md:text-3xl

                  group-hover:scale-110
                  transition
                "
              >
                {item.icon}
              </div>

              {/* TITLE */}

              <h3
                className="
                  text-sm
                  sm:text-lg
                  md:text-2xl

                  font-bold

                  mt-3
                  sm:mt-5
                  md:mt-7

                  text-gray-900

                  leading-5
                  sm:leading-6
                  md:leading-7

                  group-hover:text-purple-700
                  transition
                "
              >
                {item.title}
              </h3>

              {/* TEXT */}

              <p
                className="
                  text-gray-500

                  text-[11px]
                  sm:text-sm
                  md:text-base

                  leading-5
                  sm:leading-6
                  md:leading-8

                  mt-2
                  sm:mt-3
                  md:mt-4
                "
              >
                {item.text}
              </p>

            </div>

          ))}

        </div>

        {/* ================= BOTTOM CTA ================= */}

        <div
          className="
            mt-12
            sm:mt-16
            md:mt-20

            bg-gradient-to-r
            from-purple-700
            to-pink-500

            rounded-2xl
            sm:rounded-[28px]
            md:rounded-[35px]

            text-center

            py-8
            sm:py-10
            md:py-14

            px-4
            sm:px-8

            text-white

            shadow-2xl
          "
        >

          <h3
            className="
              text-2xl
              sm:text-3xl
              md:text-4xl
              font-bold
              leading-tight
            "
          >
            Looking For Something Unique?
          </h3>

          <p
            className="
              mt-3
              sm:mt-5

              text-white/90

              text-sm
              sm:text-base
              md:text-lg

              max-w-2xl
              mx-auto

              leading-6
              sm:leading-7
            "
          >
            Share your idea and we'll create a completely personalized resin
            artwork made especially for you.
          </p>

          <Link href="/custom-order">

            <button
              className="
                mt-5
                sm:mt-8

                bg-white
                text-purple-700

                font-bold

                text-sm
                sm:text-base

                px-5
                sm:px-8

                py-2.5
                sm:py-4

                rounded-lg
                sm:rounded-xl

                hover:scale-105

                transition
              "
            >
              Request Custom Order
            </button>

          </Link>

        </div>

      </div>

    </section>
  );
}