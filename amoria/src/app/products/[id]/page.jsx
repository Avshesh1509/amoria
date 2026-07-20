"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

import { useProducts } from "@/context/ProductContext";

import ProductGallery from "@/components/ProductGallery";
import ProductRating from "@/components/ProductRating";
import AddToCartButton from "@/components/AddToCartButton";
import WishlistButton from "@/components/WishlistButton";
import RelatedProducts from "@/components/RelatedProducts";
import ProductReviews from "@/components/ProductReviews";

export default function ProductDetailsPage() {
  const { id } = useParams();

  const { products } = useProducts();

  if (products.length === 0) {
    return (
      <div className="flex justify-center items-center h-screen text-2xl font-semibold">
        Loading...
      </div>
    );
  }

  const product = products.find(
    (item) => String(item.id) === String(id)
  );

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center h-screen gap-5">
        <h1 className="text-4xl font-bold text-red-600">
          Product Not Found 😔
        </h1>

        <Link
          href="/products"
          className="bg-purple-700 text-white px-6 py-3 rounded-xl"
        >
          Back to Shop
        </Link>
      </div>
    );
  }

  const {
    name,
    image,
    images,
    category,
    description,
    price,
    badge,
    rating,
  } = product;
    return (
    <>
      <section className="max-w-7xl mx-auto px-6 py-16">

        <Link
          href="/products"
          className="inline-flex items-center text-purple-700 font-semibold hover:underline mb-10"
        >
          ← Back to Products
        </Link>

        <div className="grid lg:grid-cols-2 gap-16">

          {/* Product Gallery */}

          <ProductGallery
            images={images || [image]}
            name={name}
          />

          {/* Product Details */}

          <div>

            <div className="flex flex-wrap gap-3">

              <span className="bg-purple-100 text-purple-700 px-4 py-2 rounded-full font-medium">
                {category}
              </span>

              {badge && (
                <span className="bg-orange-500 text-white px-4 py-2 rounded-full font-medium">
                  {badge}
                </span>
              )}

            </div>

            <h1 className="text-5xl font-bold mt-6">
              {name}
            </h1>

            <div className="mt-5">
              <ProductRating productId={product.id} />
            </div>

            <h2 className="text-4xl font-bold text-purple-700 mt-6">
              {price}
            </h2>

            <div className="mt-10 border-t pt-8">

              <h3 className="text-3xl font-bold mb-5">
                Product Description
              </h3>

              <p className="text-gray-600 leading-8 text-lg">
                {description}
              </p>

            </div>

            <div className="grid grid-cols-2 gap-4 mt-10">

              <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                ✅ In Stock
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                🚚 Free Shipping
              </div>

              <div className="bg-orange-50 border border-orange-200 rounded-xl p-4">
                🔄 7 Days Return
              </div>

              <div className="bg-purple-50 border border-purple-200 rounded-xl p-4">
                🔒 Secure Payment
              </div>

            </div>
                        <div className="flex flex-wrap gap-4 mt-10">

              <AddToCartButton product={product} />

              <WishlistButton product={product} />

              <button className="border-2 border-purple-700 text-purple-700 px-8 py-3 rounded-xl hover:bg-purple-700 hover:text-white transition">
                Buy Now
              </button>

            </div>

          </div>

        </div>

      </section>

      {/* Reviews */}

      <section className="max-w-7xl mx-auto px-6 pb-14">

        <ProductReviews productId={product.id} />

      </section>

      {/* Related Products */}

      <section className="max-w-7xl mx-auto px-6 pb-20">

        <h2 className="text-4xl font-bold text-center mb-12">
          Related Products
        </h2>

        <RelatedProducts
          currentId={product.id}
          category={product.category}
        />

      </section>

    </>
  );
}
