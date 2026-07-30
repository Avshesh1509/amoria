"use client";

import Image from "next/image";
import Link from "next/link";
import { FaEye } from "react-icons/fa";

import AddToCartButton from "./AddToCartButton";
import WishlistButton from "./WishlistButton";
import ProductRating from "./ProductRating";

export default function ProductCard({
  id,
  image,
  name,
  description,
  category,
  price,
  badge,
  rating,
  stock,
  view,
  onQuickView,
}) {
  const shortDescription =
    description?.length > 65
      ? description.substring(0, 65) + "..."
      : description || "";

  // ==========================================
  // STOCK
  // ==========================================

  const productStock =
    stock === null || stock === undefined
      ? 0
      : Number(stock);

  const isOutOfStock = productStock <= 0;

  const isLowStock =
    productStock > 0 && productStock <= 5;

  // ==========================================
  // PRODUCT DATA
  // ==========================================

  const productData = {
    id,
    image,
    name,
    description,
    category,
    price,
    badge,
    rating,
    stock: productStock,
  };

  return (
    <div
      className={`
        group relative overflow-hidden
        bg-white
        rounded-xl sm:rounded-2xl md:rounded-3xl
        border border-gray-100

        shadow-[0_4px_18px_rgba(0,0,0,0.06)]
        hover:shadow-[0_15px_40px_rgba(0,0,0,0.12)]

        transition-all duration-300

        ${
          view === "list"
            ? "flex flex-col md:flex-row"
            : "flex flex-col"
        }
      `}
    >

      {/* ==========================================
          IMAGE
      ========================================== */}

      <div
        className={`
          relative overflow-hidden bg-gray-100

          ${
            view === "list"
              ? "w-full md:w-80 md:flex-shrink-0"
              : "w-full"
          }
        `}
      >

        <Link
          href={`/products/${id}`}
          className="block relative"
        >
          <Image
            src={image}
            alt={name}
            width={600}
            height={600}
            unoptimized
            className={`
              w-full
              object-cover
              transition-transform duration-500
              group-hover:scale-105

              ${
                view === "list"
                  ? "h-60 sm:h-72 md:h-full"
                  : "h-40 sm:h-56 md:h-72"
              }
            `}
          />
        </Link>

        {/* ==========================================
            CATEGORY + BADGE
        ========================================== */}

        <div
          className="
            absolute
            top-2
            left-2
            flex
            flex-col
            gap-1
            z-20
          "
        >

          <span
            className="
              w-fit
              bg-purple-700
              text-white
              text-[8px]
              sm:text-xs
              font-semibold
              px-2
              sm:px-3
              py-1
              rounded-full
              shadow
            "
          >
            {category}
          </span>

          {badge && (
            <span
              className={`
                w-fit
                text-white
                text-[8px]
                sm:text-xs
                font-semibold
                px-2
                sm:px-3
                py-1
                rounded-full
                shadow

                ${
                  badge === "Best Seller"
                    ? "bg-orange-500"
                    : "bg-green-600"
                }
              `}
            >
              {badge}
            </span>
          )}

        </div>

        {/* ==========================================
            STOCK BADGE
        ========================================== */}

        <div className="absolute top-2 right-2 z-20">

          {isOutOfStock ? (

            <span
              className="
                bg-red-600
                text-white
                text-[8px]
                sm:text-xs
                font-bold
                px-2
                sm:px-3
                py-1
                rounded-full
                shadow
              "
            >
              Out of Stock
            </span>

          ) : isLowStock ? (

            <span
              className="
                bg-orange-500
                text-white
                text-[8px]
                sm:text-xs
                font-bold
                px-2
                sm:px-3
                py-1
                rounded-full
                shadow
              "
            >
              Only {productStock} left
            </span>

          ) : (

            <span
              className="
                bg-green-600
                text-white
                text-[8px]
                sm:text-xs
                font-bold
                px-2
                sm:px-3
                py-1
                rounded-full
                shadow
              "
            >
              In Stock
            </span>

          )}

        </div>

        {/* ==========================================
            QUICK VIEW
        ========================================== */}

        <button
          type="button"
          onClick={() => onQuickView?.(productData)}
          className="
            hidden sm:flex

            absolute
            bottom-3
            left-1/2
            -translate-x-1/2
            z-30

            bg-white
            text-purple-700

            px-4
            py-2
            rounded-full

            shadow-lg

            items-center
            gap-2

            text-xs
            font-semibold

            opacity-0
            group-hover:opacity-100

            hover:bg-purple-700
            hover:text-white

            transition-all
            duration-300
          "
        >
          <FaEye />
          Quick View
        </button>

      </div>

      {/* ==========================================
          CONTENT
      ========================================== */}

      <div
        className={`
          flex
          flex-col
          flex-1

          p-2.5
          sm:p-5
          md:p-6

          ${
            view === "list"
              ? "justify-between"
              : ""
          }
        `}
      >

        {/* PRODUCT NAME */}

        <Link href={`/products/${id}`}>
          <h2
            className="
              text-[13px]
              sm:text-lg
              md:text-2xl

              font-bold
              text-gray-900

              line-clamp-2

              leading-4
              sm:leading-6
              md:leading-7

              group-hover:text-purple-700
              transition-colors
            "
          >
            {name}
          </h2>
        </Link>

        {/* DESCRIPTION */}

        <p
          className="
            hidden sm:block

            text-gray-500
            text-sm
            md:text-base

            mt-2
            leading-6

            line-clamp-2
          "
        >
          {shortDescription}
        </p>

        {/* ==========================================
            PRICE + RATING
        ========================================== */}

        <div className="mt-2 sm:mt-4">

          <p
            className="
              text-[16px]
              sm:text-2xl
              md:text-3xl

              font-extrabold

              bg-gradient-to-r
              from-purple-700
              to-pink-500

              bg-clip-text
              text-transparent
            "
          >
            {price}
          </p>

          <div
            className="
              mt-1
              sm:mt-2

              scale-[0.78]
              sm:scale-100

              origin-left
            "
          >
            <ProductRating productId={id} />
          </div>

        </div>

        {/* ==========================================
            STOCK INFORMATION
        ========================================== */}

        <div className="mt-2 sm:mt-3">

          {isOutOfStock ? (

            <p className="text-xs sm:text-sm font-semibold text-red-600">
              ❌ Currently unavailable
            </p>

          ) : isLowStock ? (

            <p className="text-xs sm:text-sm font-semibold text-orange-600">
              ⚠️ Hurry! Only {productStock} left
            </p>

          ) : (

            <p className="text-xs sm:text-sm font-semibold text-green-600">
              ✓ {productStock} items available
            </p>

          )}

        </div>

        {/* ==========================================
            TAGS
        ========================================== */}

        <div
          className="
            flex
            gap-1
            sm:gap-2

            mt-2
            sm:mt-4

            overflow-hidden
          "
        >

          <span
            className="
              bg-purple-100
              text-purple-700

              text-[7px]
              sm:text-xs

              px-1.5
              sm:px-3

              py-1

              rounded-full
              whitespace-nowrap
            "
          >
            Handmade
          </span>

          <span
            className="
              bg-pink-100
              text-pink-700

              text-[7px]
              sm:text-xs

              px-1.5
              sm:px-3

              py-1

              rounded-full
              whitespace-nowrap
            "
          >
            Premium
          </span>

          <span
            className="
              hidden sm:block

              bg-green-100
              text-green-700

              text-xs

              px-3
              py-1

              rounded-full
              whitespace-nowrap
            "
          >
            Resin Art
          </span>

        </div>

        {/* ==========================================
            ACTIONS
        ========================================== */}

        <div
          className="
            flex
            items-center
            justify-between

            gap-1

            mt-3
            sm:mt-5

            pt-3
            sm:pt-5

            border-t
            border-gray-100
          "
        >

          {/* WISHLIST */}

          <div
            className="
              shrink-0

              scale-[0.78]
              sm:scale-100

              origin-left
            "
          >
            <WishlistButton
              product={productData}
            />
          </div>

          {/* ADD TO CART */}

          <div
            className="
              min-w-0
              flex
              justify-end
            "
          >

            {isOutOfStock ? (

              <button
                type="button"
                disabled
                className="
                  flex
                  items-center
                  justify-center
                  gap-1

                  bg-gray-300
                  text-gray-600

                  font-semibold

                  text-[9px]
                  sm:text-sm

                  px-2
                  sm:px-4

                  py-1.5
                  sm:py-2.5

                  rounded-md
                  sm:rounded-xl

                  cursor-not-allowed

                  whitespace-nowrap
                "
              >
                ❌ Out of Stock
              </button>

            ) : (

              <AddToCartButton
                product={productData}
              />

            )}

          </div>

        </div>

      </div>

    </div>
  );
}