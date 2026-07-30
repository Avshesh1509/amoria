import Image from "next/image";

export default function AboutStory() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

        {/* Left */}
        <div>
          <span className="text-purple-700 font-semibold uppercase tracking-widest">
            Our Story
          </span>

          <h2 className="text-5xl font-bold mt-4 leading-tight">
            Handmade Art That Creates
            <span className="text-purple-700"> Lasting Memories</span>
          </h2>

          <p className="mt-8 text-gray-600 leading-8 text-lg">
            AMORIA was created with one simple vision—to turn resin into
            beautiful pieces of art that bring happiness to every home.
            Every creation is handcrafted with attention to detail,
            premium materials, and creativity.
          </p>

          <p className="mt-6 text-gray-600 leading-8 text-lg">
            From customized gifts to luxury home décor, our mission is
            to deliver unique products that people can cherish for years.
          </p>
        </div>

        {/* Right */}
        <div className="relative">
          <Image
            src="/about-story12.jpg"
            alt="About AMORIA"
            width={700}
            height={700}
            className="rounded-3xl shadow-2xl object-cover w-full h-[550px]"
          />
        </div>

      </div>
    </section>
  );
}