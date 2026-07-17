import Link from "next/link";

export default function AboutCTA() {
  return (
    <section className="py-24 bg-gradient-to-r from-purple-700 via-pink-600 to-purple-800 text-white">
      <div className="max-w-5xl mx-auto px-6 text-center">

        <h2 className="text-5xl font-bold">
          Ready to Own Something Truly Unique?
        </h2>

        <p className="mt-6 text-xl text-purple-100 leading-8">
          Discover handcrafted resin art designed with passion and
          attention to every detail. Find the perfect piece for your
          home or a memorable gift for someone special.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-5">

          <Link
            href="/products"
            className="bg-white text-purple-700 px-8 py-4 rounded-xl font-bold hover:scale-105 transition"
          >
            Shop Now
          </Link>

          <Link
            href="/contact"
            className="border-2 border-white px-8 py-4 rounded-xl font-bold hover:bg-white hover:text-purple-700 transition"
          >
            Contact Us
          </Link>

        </div>

      </div>
    </section>
  );
}