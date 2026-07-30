"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import Image from "next/image";
import {
  FaPaperPlane,
  FaGift,
  FaBell,
  FaLock,
} from "react-icons/fa";

export default function Newsletter() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!email.includes("@")) {
      toast.error("Please enter a valid email address");
      return;
    }

    toast.success("🎉 Welcome to Amoria!");

    setEmail("");
  };

  return (
    <section
      className="
        relative
        py-16
        sm:py-20
        lg:py-28
        overflow-hidden
        bg-gradient-to-b
        from-[#faf7f5]
        via-white
        to-[#faf7f5]
      "
    >

      {/* ================= DECORATIONS ================= */}

      <Image
        src="/decorations/flower-top-left.png"
        alt=""
        width={180}
        height={180}
        className="
          absolute
          top-0
          left-0
          w-24
          sm:w-36
          lg:w-44
          opacity-20
          sm:opacity-25
          pointer-events-none
        "
      />

      <Image
        src="/decorations/flower-bottom-right.png"
        alt=""
        width={200}
        height={200}
        className="
          absolute
          bottom-0
          right-0
          w-28
          sm:w-40
          lg:w-48
          opacity-20
          sm:opacity-25
          pointer-events-none
        "
      />

      {/* ================= CONTAINER ================= */}

      <div
        className="
          relative
          max-w-6xl
          mx-auto
          px-3
          sm:px-6
          lg:px-8
        "
      >

        {/* ================= NEWSLETTER CARD ================= */}

        <div
          className="
            rounded-[28px]
            sm:rounded-[35px]
            lg:rounded-[40px]

            overflow-hidden

            shadow-[0_20px_60px_rgba(0,0,0,.08)]

            bg-gradient-to-r
            from-purple-700
            via-purple-600
            to-pink-500
          "
        >

          <div
            className="
              px-4
              sm:px-10
              lg:px-16

              py-10
              sm:py-14
              lg:py-16

              text-center
              text-white
            "
          >

            {/* ================= BADGE ================= */}

            <span
              className="
                inline-flex
                items-center
                gap-2

                bg-white/20
                backdrop-blur-md

                px-3
                sm:px-5

                py-1.5
                sm:py-2

                rounded-full

                text-[10px]
                sm:text-sm

                font-semibold
              "
            >
              <FaBell />

              Join Our Newsletter
            </span>

            {/* ================= HEADING ================= */}

            <h2
              className="
                mt-4
                sm:mt-5
                lg:mt-6

                text-3xl
                sm:text-5xl
                lg:text-6xl

                font-extrabold

                leading-tight
              "
            >
              Stay Inspired
            </h2>

            {/* ================= DESCRIPTION ================= */}

            <p
              className="
                mt-4
                sm:mt-5
                lg:mt-6

                text-xs
                sm:text-base
                lg:text-lg

                text-white/90

                max-w-2xl
                mx-auto

                leading-5
                sm:leading-7
                lg:leading-8
              "
            >
              Be the first to discover our newest handmade resin creations,
              limited edition collections, exclusive offers and special
              custom-order updates.
            </p>

            {/* ================= OFFER ================= */}

            <div
              className="
                mt-6
                sm:mt-7
                lg:mt-8

                inline-flex
                items-center
                justify-center
                gap-2
                sm:gap-3

                bg-white
                text-purple-700

                px-4
                sm:px-6

                py-2
                sm:py-3

                rounded-full

                text-[10px]
                sm:text-sm
                lg:text-base

                font-bold

                shadow-xl
              "
            >
              <FaGift />

              Get 10% OFF Your First Order
            </div>

            {/* =================================================
                DESKTOP-STYLE EMAIL FORM
            ================================================= */}

            <form
              onSubmit={handleSubscribe}
              className="
                mt-7
                sm:mt-8
                lg:mt-10

                flex
                flex-row

                gap-2
                sm:gap-3
                lg:gap-4

                w-full
                max-w-3xl
                mx-auto
              "
            >

              {/* EMAIL */}

              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="
                  flex-1
                  min-w-0

                  h-11
                  sm:h-14
                  lg:h-16

                  rounded-xl
                  sm:rounded-2xl

                  px-3
                  sm:px-5
                  lg:px-7

                  text-gray-800

                  text-[10px]
                  sm:text-base
                  lg:text-lg

                  outline-none

                  shadow-lg

                  placeholder:text-gray-400
                "
              />

              {/* SUBSCRIBE */}

              <button
                type="submit"
                className="
                  shrink-0

                  h-11
                  sm:h-14
                  lg:h-16

                  px-3
                  sm:px-6
                  lg:px-10

                  rounded-xl
                  sm:rounded-2xl

                  bg-black
                  hover:bg-gray-900

                  transition

                  text-white

                  font-bold

                  text-[10px]
                  sm:text-sm
                  lg:text-base

                  flex
                  items-center
                  justify-center

                  gap-1
                  sm:gap-2
                  lg:gap-3

                  shadow-xl

                  active:scale-95
                "
              >
                <FaPaperPlane />

                <span>
                  Subscribe
                </span>
              </button>

            </form>

            {/* ================= BOTTOM FEATURES ================= */}

            <div
              className="
                grid
                grid-cols-3

                gap-2
                sm:gap-4
                lg:gap-6

                mt-8
                sm:mt-10
                lg:mt-14
              "
            >

              {/* FEATURE 1 */}

              <div
                className="
                  bg-white/10
                  backdrop-blur-md

                  rounded-xl
                  sm:rounded-2xl

                  p-2
                  sm:p-4
                  lg:p-5

                  min-w-0
                "
              >

                <h3
                  className="
                    font-bold

                    text-[9px]
                    sm:text-sm
                    lg:text-lg

                    leading-tight
                  "
                >
                  Exclusive Offers
                </h3>

                <p
                  className="
                    text-white/80

                    mt-1
                    sm:mt-2

                    text-[7px]
                    sm:text-xs
                    lg:text-sm

                    leading-3
                    sm:leading-5
                  "
                >
                  Early access to discounts and premium launches.
                </p>

              </div>

              {/* FEATURE 2 */}

              <div
                className="
                  bg-white/10
                  backdrop-blur-md

                  rounded-xl
                  sm:rounded-2xl

                  p-2
                  sm:p-4
                  lg:p-5

                  min-w-0
                "
              >

                <h3
                  className="
                    font-bold

                    text-[9px]
                    sm:text-sm
                    lg:text-lg

                    leading-tight
                  "
                >
                  New Collections
                </h3>

                <p
                  className="
                    text-white/80

                    mt-1
                    sm:mt-2

                    text-[7px]
                    sm:text-xs
                    lg:text-sm

                    leading-3
                    sm:leading-5
                  "
                >
                  Never miss our newest handmade resin products.
                </p>

              </div>

              {/* FEATURE 3 */}

              <div
                className="
                  bg-white/10
                  backdrop-blur-md

                  rounded-xl
                  sm:rounded-2xl

                  p-2
                  sm:p-4
                  lg:p-5

                  min-w-0
                "
              >

                <div
                  className="
                    flex
                    items-center
                    justify-center

                    gap-1
                    sm:gap-2

                    font-bold

                    text-[9px]
                    sm:text-sm
                    lg:text-lg

                    leading-tight
                  "
                >

                  <FaLock />

                  Spam Free

                </div>

                <p
                  className="
                    text-white/80

                    mt-1
                    sm:mt-2

                    text-[7px]
                    sm:text-xs
                    lg:text-sm

                    leading-3
                    sm:leading-5
                  "
                >
                  Your email is safe. We never share your information.
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}