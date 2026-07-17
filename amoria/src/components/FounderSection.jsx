import Image from "next/image";

export default function FounderSection() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

        {/* Founder Image */}
        <div className="flex justify-center">
          <Image
            src="/founder.jpg"
            alt="Founder of AMORIA"
            width={500}
            height={600}
            className="rounded-3xl shadow-2xl object-cover"
          />
        </div>

        {/* Founder Details */}
        <div>

          <span className="text-purple-700 font-semibold uppercase tracking-widest">
            Meet the Founder
          </span>

          <h2 className="text-5xl font-bold mt-4">
            Handmade with Passion
          </h2>

          <p className="mt-8 text-gray-600 text-lg leading-8">
            Hi! I'm the founder of <strong>AMORIA</strong>.
            I started this journey with a passion for creating unique,
            handcrafted resin art that brings beauty and meaning into
            everyday life.
          </p>

          <p className="mt-6 text-gray-600 text-lg leading-8">
            Every product is personally designed, crafted, and carefully
            finished to ensure premium quality. My goal is to create
            memorable gifts and elegant home décor that customers truly
            love.
          </p>

          <div className="mt-8 border-l-4 border-purple-700 pl-6">
            <p className="italic text-xl text-gray-700">
              "Every handmade creation tells a unique story."
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}