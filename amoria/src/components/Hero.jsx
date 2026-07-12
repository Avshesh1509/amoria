import Image from "next/image";

export default function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-8 py-20 flex items-center justify-between gap-20">

      <div className="max-w-screen-2xl mx-auto px-10 flex flex-col md:flex-row items-center justify-between gap-20">

        {/* Left Side */}
        <div className="max-w-xl">
          <h2 className="text-6xl font-bold text-purple-700 leading-tight">
            Handmade <br /> Resin Art
          </h2>

          <p className="mt-6 text-lg text-gray-600">
            Premium handmade resin products for your home,
            gifts, and custom orders.
          </p>

          <button className="mt-8 bg-purple-700 text-white px-8 py-3 rounded-lg hover:bg-purple-800 transition duration-300">
            Shop Now
          </button>
        </div>

        {/* Right Side */}
        <div className="w-full max-w-md">
          <Image
            src="/image/hero2.jpg"
            alt="Resin Art"
            width={500}
            height={500}
            priority
            className="w-full h-auto rounded-3xl shadow-2xl object-cover"
          />
        </div>

      </div>

    </section>
  );
}