"use client";

import Image from "next/image";
import products from "@/data/products";
import ProductCard from "./ProductCard";

export default function FeaturedProducts() {
  const featuredProducts = products.slice(0, 4);

  return (
    <section className="relative py-12 sm:py-16 lg:py-24 bg-[#faf7f5] overflow-hidden">

      {/* ================= DECORATIONS ================= */}

      <Image
        src="/decorations/gold-bottom-right.png"
        alt=""
        width={220}
        height={220}
        className="
          absolute
          top-0
          right-0

          w-24
          h-24
          sm:w-36
          sm:h-36
          lg:w-[220px]
          lg:h-[220px]

          opacity-40
          sm:opacity-60
          lg:opacity-70

          pointer-events-none
          select-none
        "
      />

      <Image
        src="/decorations/flower-bottom-left.png"
        alt=""
        width={220}
        height={220}
        className="
          absolute
          bottom-0
          left-0

          w-24
          h-24
          sm:w-36
          sm:h-36
          lg:w-[220px]
          lg:h-[220px]

          opacity-40
          sm:opacity-60
          lg:opacity-70

          pointer-events-none
          select-none
        "
      />

      <Image
        src="/decorations/gold-top-left.png"
        alt=""
        width={180}
        height={180}
        className="
          absolute

          top-20
          left-2

          sm:top-24
          sm:left-8

          lg:top-32
          lg:left-20

          w-20
          h-20
          sm:w-28
          sm:h-28
          lg:w-[180px]
          lg:h-[180px]

          opacity-20
          sm:opacity-30
          lg:opacity-40

          pointer-events-none
          select-none
        "
      />

      {/* ================= MAIN ================= */}

      <div className="relative z-10 max-w-7xl mx-auto px-3 sm:px-5 lg:px-6">

        {/* ================= HEADING ================= */}

        <div className="text-center mb-8 sm:mb-12 lg:mb-16">

          {/* Badge */}

          <span
            className="
              inline-flex
              items-center
              justify-center

              bg-purple-100
              text-purple-700

              px-3
              py-1.5

              sm:px-4
              sm:py-2

              lg:px-5
              lg:py-2

              rounded-full

              text-[10px]
              sm:text-xs
              lg:text-sm

              font-semibold
            "
          >
            ⭐ Best Seller Collection
          </span>

          {/* Heading */}

          <h2
            className="
              mt-4
              sm:mt-5
              lg:mt-6

              text-2xl
              sm:text-4xl
              lg:text-5xl

              font-extrabold
              text-gray-900

              leading-tight
            "
          >
            Featured Products
          </h2>

          {/* Description */}

          <p
            className="
              mt-3
              sm:mt-4
              lg:mt-5

              text-sm
              sm:text-base
              lg:text-lg

              text-gray-500

              max-w-2xl
              mx-auto

              leading-6
              sm:leading-7
              lg:leading-8

              px-2
            "
          >
            Discover our most loved handcrafted resin creations made with
            premium materials and attention to every tiny detail.
          </p>

        </div>

        {/* ================= PRODUCTS ================= */}

        <div
          className="
            grid

            grid-cols-2

            sm:grid-cols-2

            lg:grid-cols-3

            gap-3
            sm:gap-5
            lg:gap-10
          "
        >

          {featuredProducts.map((product) => (

            <div
              key={product.id}
              className="
                min-w-0
                transition
                duration-500
                lg:hover:-translate-y-3
              "
            >

              <ProductCard
                id={product.id}
                image={product.image}
                name={product.name}
                description={product.description}
                category={product.category}
                price={product.price}
                rating={product.rating}
              />

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}