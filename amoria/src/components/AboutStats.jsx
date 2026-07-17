"use client";

import CountUp from "react-countup";
import { FaBoxOpen, FaUsers, FaStar, FaShippingFast } from "react-icons/fa";

const stats = [
  {
    icon: <FaBoxOpen className="text-4xl text-purple-700" />,
    number: 250,
    suffix: "+",
    title: "Products Created",
  },
  {
    icon: <FaUsers className="text-4xl text-pink-600" />,
    number: 180,
    suffix: "+",
    title: "Happy Customers",
  },
  {
    icon: <FaStar className="text-4xl text-yellow-500" />,
    number: 4.9,
    decimals: 1,
    title: "Average Rating",
  },
  {
    icon: <FaShippingFast className="text-4xl text-green-600" />,
    number: 300,
    suffix: "+",
    title: "Orders Delivered",
  },
];

export default function AboutStats() {
  return (
    <section className="py-24 bg-gradient-to-r from-purple-700 to-pink-600 text-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold">
            Our Achievements
          </h2>

          <p className="mt-4 text-purple-100">
            Growing with creativity, quality, and customer trust.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">

          {stats.map((item, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 text-center"
            >
              <div className="flex justify-center mb-5">
                {item.icon}
              </div>

              <h3 className="text-5xl font-bold">
                <CountUp
                  end={item.number}
                  duration={2.5}
                  decimals={item.decimals || 0}
                />
                {item.suffix}
              </h3>

              <p className="mt-4 text-lg">
                {item.title}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}