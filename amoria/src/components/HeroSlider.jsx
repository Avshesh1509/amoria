"use client";

import { useEffect, useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";

const slides = [
  {
    id: 1,
    image: "/banner1.jpg",
    title: "Luxury Resin Art",
    subtitle: "Handmade premium resin creations for your dream home.",
    badge: "🔥 New Collection",
    button: "Shop Now",
  },
  {
    id: 2,
    image: "/banner2.jpg",
    title: "Custom Resin Gifts",
    subtitle: "Personalized gifts crafted with love and creativity.",
    badge: "🎁 Best Seller",
    button: "Explore",
  },
  {
    id: 3,
    image: "/resin3.png",
    title: "Elegant Home Decor",
    subtitle: "Transform your home with unique resin masterpieces.",
    badge: "✨ Limited Edition",
    button: "View Collection",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;

    const interval = setInterval(() => {
      setCurrent((prev) =>
        prev === slides.length - 1 ? 0 : prev + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [paused]);

  const nextSlide = () => {
    setCurrent((prev) =>
      prev === slides.length - 1 ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );
  };

  return (
    <section
      className="relative h-[75vh] md:h-[90vh] overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Progress Bar */}
      <div className="absolute top-0 left-0 w-full h-1 bg-white/20 z-50">
        <div
          key={current}
          className="h-full bg-gradient-to-r from-purple-500 to-pink-500 animate-progress"
        />
      </div>

      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            current === index ? "opacity-100 z-10" : "opacity-0"
          }`}
        >
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            priority
            className="object-cover scale-105 transition-transform duration-[6000ms]"
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent"></div>

          {/* Content */}
          <div className="absolute inset-0 flex items-center">
            <div className="max-w-7xl mx-auto px-6 w-full">

              <div className="max-w-xl bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 shadow-2xl">

                <span className="inline-block bg-purple-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                  {slide.badge}
                </span>

                <h1 className="mt-6 text-5xl md:text-7xl font-extrabold text-white leading-tight">
                  {slide.title}
                </h1>

                <p className="mt-5 text-lg md:text-xl text-gray-200">
                  {slide.subtitle}
                </p>

                <Link href="/">
                  <button className="mt-8 bg-gradient-to-r from-purple-600 to-pink-500 hover:scale-105 transition-all duration-300 px-8 py-4 rounded-xl text-white text-lg font-bold shadow-xl">
                    {slide.button}
                  </button>
                </Link>

              </div>

            </div>
          </div>
        </div>
      ))}

      {/* Left */}
      <button
        onClick={prevSlide}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-50 bg-white/80 hover:bg-white w-12 h-12 rounded-full flex items-center justify-center transition shadow-lg"
      >
        <FaChevronLeft />
      </button>

      {/* Right */}
      <button
        onClick={nextSlide}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-50 bg-white/80 hover:bg-white w-12 h-12 rounded-full flex items-center justify-center transition shadow-lg"
      >
        <FaChevronRight />
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-50">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`transition-all duration-300 ${
              current === index
                ? "w-10 h-3 rounded-full bg-purple-500"
                : "w-3 h-3 rounded-full bg-white/70"
            }`}
          />
        ))}
      </div>
    </section>
  );
}