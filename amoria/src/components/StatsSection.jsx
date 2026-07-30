"use client";

import Image from "next/image";

export default function StatsSection() {
  const features = [
    {
      icon: "🚚",
      title: "Free Shipping",
      subtitle: "On Eligible Orders",
    },
    {
      icon: "🔒",
      title: "Secure Payment",
      subtitle: "100% Safe Checkout",
    },
    {
      icon: "🎨",
      title: "Handmade Resin Art",
      subtitle: "Crafted with Love",
    },
    {
      icon: "💝",
      title: "Custom Orders",
      subtitle: "Made Just for You",
    },
  ];

  return (
    <section className="relative py-24 bg-[#faf7f5] overflow-hidden">

      {/* Decorations */}

      <Image
        src="/decorations/gold-top-left.png"
        alt=""
        width={180}
        height={180}
        className="absolute top-10 left-0 opacity-40 pointer-events-none select-none"
      />

      <Image
        src="/decorations/flower-bottom-right.png"
        alt=""
        width={200}
        height={200}
        className="absolute bottom-0 right-0 opacity-30 pointer-events-none select-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-16">

          <span className="inline-block px-5 py-2 rounded-full bg-purple-100 text-purple-700 font-semibold">
            ✨ Why Choose Amoria
          </span>

          <h2 className="mt-6 text-5xl font-extrabold text-gray-900">
            Crafted With Love,
            <br />
            Delivered With Care
          </h2>

          <p className="mt-5 max-w-2xl mx-auto text-gray-500 text-lg leading-8">
            Every resin artwork is handmade using premium materials,
            beautiful designs and exceptional craftsmanship.
          </p>

        </div>

        {/* Cards */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {features.map((item, index) => (

            <div
              key={index}
              className="group bg-white rounded-[30px] border border-white shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 p-8 text-center"
            >

              <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center text-5xl group-hover:scale-110 transition duration-500">

                {item.icon}

              </div>

              <h3 className="mt-6 text-2xl font-bold text-gray-900 group-hover:text-purple-700 transition-colors">

                {item.title}

              </h3>

              <p className="mt-3 text-gray-500 leading-7">

                {item.subtitle}

              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}