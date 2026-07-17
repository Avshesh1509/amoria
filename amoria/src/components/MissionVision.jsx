import { FaBullseye, FaEye } from "react-icons/fa";

export default function MissionVision() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-purple-700">
            Mission & Vision
          </h2>

          <p className="text-gray-500 mt-4">
            Our purpose and the future we are building.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Mission */}
          <div className="bg-white rounded-3xl shadow-xl p-10 hover:-translate-y-2 transition duration-300">

            <div className="w-16 h-16 rounded-full bg-purple-100 flex items-center justify-center mb-6">
              <FaBullseye className="text-3xl text-purple-700" />
            </div>

            <h3 className="text-3xl font-bold mb-4">
              Our Mission
            </h3>

            <p className="text-gray-600 leading-8">
              To create premium handcrafted resin art that adds beauty,
              elegance, and unforgettable memories to every home through
              creativity, quality, and passion.
            </p>

          </div>

          {/* Vision */}
          <div className="bg-white rounded-3xl shadow-xl p-10 hover:-translate-y-2 transition duration-300">

            <div className="w-16 h-16 rounded-full bg-pink-100 flex items-center justify-center mb-6">
              <FaEye className="text-3xl text-pink-600" />
            </div>

            <h3 className="text-3xl font-bold mb-4">
              Our Vision
            </h3>

            <p className="text-gray-600 leading-8">
              To become one of India's most trusted resin art brands,
              known for unique handmade creations, exceptional quality,
              and customer satisfaction.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}