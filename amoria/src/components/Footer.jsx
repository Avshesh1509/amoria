"use client";

import Link from "next/link";
import Image from "next/image";
import socialLinks from "@/data/socialLinks";
import businessInfo from "@/data/businessInfo";

import {
  FaFacebookF,
  FaInstagram,
  FaPinterestP,
  FaWhatsapp,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaArrowUp,
  FaCcVisa,
  FaCcMastercard,
  FaCcPaypal,
} from "react-icons/fa";

import { SiRazorpay } from "react-icons/si";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative mt-16 sm:mt-20 lg:mt-24 overflow-hidden bg-[#151515] text-white">

      {/* ================= DECORATIONS ================= */}

      <Image
        src="/decorations/flower-top-left.png"
        alt=""
        width={230}
        height={230}
        className="
          absolute
          top-0
          left-0
          w-24
          sm:w-40
          lg:w-56
          opacity-10
          sm:opacity-15
          pointer-events-none
          select-none
        "
      />

      <Image
        src="/decorations/flower-bottom-right.png"
        alt=""
        width={230}
        height={230}
        className="
          absolute
          bottom-0
          right-0
          w-24
          sm:w-40
          lg:w-56
          opacity-10
          sm:opacity-15
          pointer-events-none
          select-none
        "
      />

      {/* ================= BLUR ================= */}

      <div
        className="
          absolute
          -top-32
          -left-20
          w-60
          h-60
          sm:w-72
          sm:h-72
          rounded-full
          bg-purple-700/20
          blur-[100px]
          sm:blur-[120px]
          pointer-events-none
        "
      />

      <div
        className="
          absolute
          bottom-0
          -right-20
          w-60
          h-60
          sm:w-72
          sm:h-72
          rounded-full
          bg-pink-500/20
          blur-[100px]
          sm:blur-[120px]
          pointer-events-none
        "
      />

      {/* ================= MAIN ================= */}

      <div
        className="
          relative
          max-w-7xl
          mx-auto
          px-2
          sm:px-6
          lg:px-8
          py-10
          sm:py-16
          lg:py-20
        "
      >

        {/* ================= 4 COLUMN FOOTER ================= */}

        <div
          className="
            grid
            grid-cols-4

            gap-x-2
            gap-y-8

            sm:gap-x-6
            sm:gap-y-12

            lg:gap-x-14
            lg:gap-y-14
          "
        >

          {/* =====================================================
              BRAND
          ===================================================== */}

          <div className="min-w-0">

            <h2
              className="
                text-[17px]
                sm:text-3xl
                lg:text-4xl

                font-extrabold
                leading-tight

                bg-gradient-to-r
                from-purple-400
                to-pink-400

                bg-clip-text
                text-transparent

                break-words
              "
            >
              {businessInfo.brandName}
            </h2>

            <p
              className="
                mt-3
                sm:mt-5
                lg:mt-6

                text-[8px]
                sm:text-sm
                lg:text-base

                leading-4
                sm:leading-6
                lg:leading-8

                text-gray-400

                break-words
              "
            >
              {businessInfo.description}
            </p>

            {/* Social */}

            <div
              className="
                flex
                flex-wrap

                gap-1
                sm:gap-2
                lg:gap-4

                mt-4
                sm:mt-6
                lg:mt-8
              "
            >

              <a
                href={socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="
                  w-6
                  h-6
                  sm:w-9
                  sm:h-9
                  lg:w-12
                  lg:h-12

                  rounded-full
                  bg-white/10

                  hover:bg-blue-600

                  transition-all
                  duration-300

                  flex
                  items-center
                  justify-center

                  text-[9px]
                  sm:text-xs
                  lg:text-base

                  hover:scale-110
                "
              >
                <FaFacebookF />
              </a>

              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="
                  w-6
                  h-6
                  sm:w-9
                  sm:h-9
                  lg:w-12
                  lg:h-12

                  rounded-full
                  bg-white/10

                  hover:bg-pink-600

                  transition-all
                  duration-300

                  flex
                  items-center
                  justify-center

                  text-[9px]
                  sm:text-xs
                  lg:text-base

                  hover:scale-110
                "
              >
                <FaInstagram />
              </a>

              <a
                href={socialLinks.pinterest}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Pinterest"
                className="
                  w-6
                  h-6
                  sm:w-9
                  sm:h-9
                  lg:w-12
                  lg:h-12

                  rounded-full
                  bg-white/10

                  hover:bg-red-600

                  transition-all
                  duration-300

                  flex
                  items-center
                  justify-center

                  text-[9px]
                  sm:text-xs
                  lg:text-base

                  hover:scale-110
                "
              >
                <FaPinterestP />
              </a>

              <a
                href={socialLinks.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="
                  w-6
                  h-6
                  sm:w-9
                  sm:h-9
                  lg:w-12
                  lg:h-12

                  rounded-full
                  bg-white/10

                  hover:bg-green-600

                  transition-all
                  duration-300

                  flex
                  items-center
                  justify-center

                  text-[9px]
                  sm:text-xs
                  lg:text-base

                  hover:scale-110
                "
              >
                <FaWhatsapp />
              </a>

            </div>

          </div>

          {/* =====================================================
              QUICK LINKS
          ===================================================== */}

          <div className="min-w-0">

            <h3
              className="
                text-[10px]
                sm:text-lg
                lg:text-2xl

                font-bold

                mb-3
                sm:mb-5
                lg:mb-6
              "
            >
              Quick Links
            </h3>

            <ul
              className="
                space-y-2
                sm:space-y-3
                lg:space-y-4

                text-[8px]
                sm:text-sm
                lg:text-base

                text-gray-400
              "
            >

              <li>
                <Link
                  href="/"
                  className="
                    hover:text-purple-400
                    transition
                  "
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  href="/products"
                  className="
                    hover:text-purple-400
                    transition
                  "
                >
                  Shop
                </Link>
              </li>

              <li>
                <Link
                  href="/gallery"
                  className="
                    hover:text-purple-400
                    transition
                  "
                >
                  Gallery
                </Link>
              </li>

              <li>
                <Link
                  href="/custom-order"
                  className="
                    hover:text-purple-400
                    transition
                  "
                >
                  Custom Orders
                </Link>
              </li>

              <li>
                <Link
                  href="/contact"
                  className="
                    hover:text-purple-400
                    transition
                  "
                >
                  Contact
                </Link>
              </li>

            </ul>

          </div>

          {/* =====================================================
              CONTACT
          ===================================================== */}

          <div className="min-w-0">

            <h3
              className="
                text-[10px]
                sm:text-lg
                lg:text-2xl

                font-bold

                mb-3
                sm:mb-5
                lg:mb-6
              "
            >
              Contact Us
            </h3>

            <div
              className="
                space-y-3
                sm:space-y-4
                lg:space-y-5

                text-[7px]
                sm:text-sm
                lg:text-base

                text-gray-400
              "
            >

              {/* Address */}

              <div className="flex items-start gap-1 sm:gap-2 lg:gap-3">

                <FaMapMarkerAlt
                  className="
                    mt-0.5
                    text-purple-400
                    shrink-0

                    text-[8px]
                    sm:text-xs
                    lg:text-base
                  "
                />

                <span
                  className="
                    leading-4
                    sm:leading-5
                    lg:leading-6

                    break-words
                  "
                >
                  {businessInfo.address}
                </span>

              </div>

              {/* Phone */}

              <a
                href={`tel:${businessInfo.phone}`}
                className="
                  flex
                  items-start
                  gap-1
                  sm:gap-2
                  lg:gap-3

                  hover:text-purple-400

                  transition

                  break-all
                "
              >

                <FaPhoneAlt
                  className="
                    text-purple-400
                    shrink-0
                    mt-0.5

                    text-[8px]
                    sm:text-xs
                    lg:text-base
                  "
                />

                <span>
                  {businessInfo.phone}
                </span>

              </a>

              {/* Email */}

              <a
                href={`mailto:${businessInfo.email}`}
                className="
                  flex
                  items-start
                  gap-1
                  sm:gap-2
                  lg:gap-3

                  hover:text-purple-400

                  transition

                  break-all
                "
              >

                <FaEnvelope
                  className="
                    text-purple-400
                    shrink-0
                    mt-0.5

                    text-[8px]
                    sm:text-xs
                    lg:text-base
                  "
                />

                <span>
                  {businessInfo.email}
                </span>

              </a>

              {/* Working Hours */}

              <div
                className="
                  pt-2
                  border-t
                  border-white/10

                  leading-4
                  sm:leading-5
                  lg:leading-7
                "
              >

                <p>
                  {businessInfo.workingDays}
                </p>

                <p>
                  {businessInfo.workingHours}
                </p>

              </div>

            </div>

          </div>

          {/* =====================================================
              PAYMENTS
          ===================================================== */}

          <div className="min-w-0">

            <h3
              className="
                text-[10px]
                sm:text-lg
                lg:text-2xl

                font-bold

                mb-3
                sm:mb-5
                lg:mb-6
              "
            >
              Secure Payments
            </h3>

            {/* Payment Icons */}

            <div
              className="
                flex
                flex-wrap
                items-center

                gap-2
                sm:gap-3
                lg:gap-4

                text-lg
                sm:text-2xl
                lg:text-4xl

                text-gray-300
              "
            >

              <FaCcVisa />

              <FaCcMastercard />

              <FaCcPaypal />

              <SiRazorpay />

            </div>

            {/* Trust Cards */}

            <div
              className="
                mt-4
                sm:mt-6
                lg:mt-8

                space-y-2
                sm:space-y-3
                lg:space-y-4
              "
            >

              <div
                className="
                  bg-white/10
                  hover:bg-white/15

                  rounded-lg
                  sm:rounded-xl

                  px-2
                  sm:px-3
                  lg:px-4

                  py-2
                  sm:py-3

                  text-[7px]
                  sm:text-xs
                  lg:text-sm

                  leading-3
                  sm:leading-5

                  transition

                  break-words
                "
              >
                🚚 Free Shipping on Eligible Orders
              </div>

              <div
                className="
                  bg-white/10
                  hover:bg-white/15

                  rounded-lg
                  sm:rounded-xl

                  px-2
                  sm:px-3
                  lg:px-4

                  py-2
                  sm:py-3

                  text-[7px]
                  sm:text-xs
                  lg:text-sm

                  leading-3
                  sm:leading-5

                  transition

                  break-words
                "
              >
                🔒 100% Secure Checkout
              </div>

              <div
                className="
                  bg-white/10
                  hover:bg-white/15

                  rounded-lg
                  sm:rounded-xl

                  px-2
                  sm:px-3
                  lg:px-4

                  py-2
                  sm:py-3

                  text-[7px]
                  sm:text-xs
                  lg:text-sm

                  leading-3
                  sm:leading-5

                  transition

                  break-words
                "
              >
                ❤️ Handmade with Love
              </div>

            </div>

          </div>

        </div>

        {/* =====================================================
            BOTTOM BAR
        ===================================================== */}

        <div
          className="
            border-t
            border-white/10

            mt-8
            sm:mt-12
            lg:mt-16

            pt-5
            sm:pt-7
            lg:pt-8

            flex
            items-center
            justify-between

            gap-3
          "
        >

          {/* Copyright */}

          <p
            className="
              text-gray-500

              text-[7px]
              sm:text-xs
              lg:text-sm

              leading-4
              sm:leading-6

              text-left

              max-w-[85%]
            "
          >
            © {new Date().getFullYear()}{" "}

            <span className="text-purple-400 font-semibold">
              {businessInfo.brandName}
            </span>

            . All Rights Reserved.
          </p>

          {/* Back To Top */}

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="
              w-8
              h-8
              sm:w-10
              sm:h-10
              lg:w-12
              lg:h-12

              rounded-full

              bg-gradient-to-r
              from-purple-700
              to-pink-500

              hover:scale-110
              active:scale-95

              transition-all
              duration-300

              flex
              items-center
              justify-center

              shadow-xl

              shrink-0

              text-[10px]
              sm:text-sm
              lg:text-base
            "
          >
            <FaArrowUp />
          </button>

        </div>

      </div>

    </footer>
  );
}