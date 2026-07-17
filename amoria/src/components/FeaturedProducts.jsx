"use client";

import products from "@/data/products";
import ProductCard from "./ProductCard";

export default function FeaturedProducts() {
  // First 3 products as featured
  const featuredProducts = products.slice(0, 3);

  return (
    <section className="py-20 bg-gradient-to-b from-white to-purple-50">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-14">

          <span className="inline-block bg-purple-100 text-purple-700 px-4 py-2 rounded-full font-semibold">
            ⭐ Featured Collection
          </span>

          <h2 className="text-5xl font-bold mt-6">
            Best Selling Products
          </h2>

          <p className="text-gray-500 mt-4 text-lg">
            Our most loved handmade resin creations.
          </p>

        </div>

        {/* Products */}

        <div className="grid md:grid-cols-3 gap-10">

          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              image={product.image}
              name={product.name}
              description={product.description}
              category={product.category}
              price={product.price}
              rating={product.rating}
            />
          ))}

        </div>

      </div>

    </section>
  );
}