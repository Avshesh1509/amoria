import {
  FaGem,
  FaPaintBrush,
  FaShippingFast,
  FaHeart,
} from "react-icons/fa";

const features = [
  {
    icon: <FaGem className="text-4xl text-purple-700" />,
    title: "Premium Quality",
    description:
      "Every product is made using high-quality resin for durability and a luxury finish.",
  },
  {
    icon: <FaPaintBrush className="text-4xl text-pink-600" />,
    title: "100% Handmade",
    description:
      "Each piece is carefully handcrafted with attention to every small detail.",
  },
  {
    icon: <FaShippingFast className="text-4xl text-green-600" />,
    title: "Fast Delivery",
    description:
      "Safe packaging and quick shipping across India.",
  },
  {
    icon: <FaHeart className="text-4xl text-red-500" />,
    title: "Made With Love",
    description:
      "Every creation is designed with passion to make your moments memorable.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <h2 className="text-5xl font-bold text-purple-700">
            Why Choose AMORIA?
          </h2>

          <p className="text-gray-500 mt-4">
            Reasons why our customers love our handmade creations.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-300 text-center"
            >
              <div className="flex justify-center mb-6">
                {feature.icon}
              </div>

              <h3 className="text-2xl font-bold mb-4">
                {feature.title}
              </h3>

              <p className="text-gray-600 leading-7">
                {feature.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}