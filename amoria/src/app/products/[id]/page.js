import Link from "next/link";
import { notFound } from "next/navigation";
import products from "@/data/products";
import ProductGallery from "@/components/ProductGallery";
import RelatedProducts from "@/components/RelatedProducts";

export default async function ProductDetails({ params }) {
  const { id } = await params;

  const product = products.find((item) => item.id === id);

  if (!product) {
    notFound();
  }

  return (
    <>
      <section className="max-w-7xl mx-auto px-6 py-20">

        {/* Back Button */}
        <Link
          href="/"
          className="inline-flex items-center text-purple-700 font-semibold hover:underline mb-8"
        >
          ← Back to Home
        </Link>

        <div className="grid md:grid-cols-2 gap-16 items-start">

          {/* Left Side - Product Gallery */}
          <ProductGallery
            images={product.images}
            name={product.name}
          />

          {/* Right Side */}
          <div>

            {/* Category */}
            <span className="inline-block bg-purple-100 text-purple-700 px-4 py-2 rounded-full font-medium">
              {product.category}
            </span>

            {/* Name */}
            <h1 className="text-5xl font-bold mt-5">
              {product.name}
            </h1>

            {/* Rating + Price */}
            <div className="flex items-center gap-8 mt-6">

              <span className="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full font-semibold">
                ⭐ {product.rating}
              </span>

              <span className="text-4xl font-bold text-purple-700">
                {product.price}
              </span>

            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4 mt-10">

              <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                <p className="font-semibold text-green-700">
                  ✅ In Stock
                </p>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                <p className="font-semibold text-blue-700">
                  🚚 Free Shipping
                </p>
              </div>

              <div className="bg-orange-50 border border-orange-200 rounded-xl p-4">
                <p className="font-semibold text-orange-700">
                  🔄 7 Days Return
                </p>
              </div>

              <div className="bg-purple-50 border border-purple-200 rounded-xl p-4">
                <p className="font-semibold text-purple-700">
                  🔒 Secure Payment
                </p>
              </div>

            </div>

            {/* Description */}
            <div className="mt-10 border-t pt-8">

              <h2 className="text-3xl font-bold mb-5">
                Product Description
              </h2>

              <p className="text-gray-600 text-lg leading-8">
                {product.description}
              </p>

              <div className="mt-8 space-y-3 text-gray-700">

                <p>✔ Handmade with Premium Epoxy Resin</p>

                <p>✔ Scratch Resistant & Long Lasting Finish</p>

                <p>✔ Perfect for Home Decor & Gifting</p>

                <p>✔ Premium Glossy Luxury Finish</p>

                <p>✔ Carefully Handmade by Skilled Artists</p>

              </div>

            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 mt-10">

              <button className="bg-gradient-to-r from-purple-600 to-pink-500 text-white px-8 py-4 rounded-xl font-semibold hover:scale-105 transition">
                🛒 Add to Cart
              </button>

              <button className="border-2 border-purple-600 text-purple-700 px-8 py-4 rounded-xl font-semibold hover:bg-purple-600 hover:text-white transition">
                Buy Now
              </button>

              <button className="border-2 border-red-300 text-red-500 px-8 py-4 rounded-xl font-semibold hover:bg-red-500 hover:text-white transition">
                ❤️ Wishlist
              </button>

            </div>

          </div>

        </div>

      </section>

      {/* Related Products */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <RelatedProducts
          currentId={product.id}
          category={product.category}
        />
      </section>
    </>
  );
}