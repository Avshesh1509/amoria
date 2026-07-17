"use client";

import products from "@/data/products";
import { useCategory } from "@/context/CategoryContext";

export default function CategoryFilter() {
  const { selectedCategory, setSelectedCategory } = useCategory();

  const categories = [
    {
      name: "All",
      count: products.length,
    },
    {
      name: "Home Decor",
      count: products.filter(
        (p) => p.category === "Home Decor"
      ).length,
    },
    {
      name: "Phone Accessories",
      count: products.filter(
        (p) => p.category === "Phone Accessories"
      ).length,
    },
  ];

  return (
    <div className="flex flex-wrap justify-center gap-4 mb-10">
      {categories.map((category) => (
        <button
          key={category.name}
          onClick={() => setSelectedCategory(category.name)}
          className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
            selectedCategory === category.name
              ? "bg-purple-700 text-white shadow-lg"
              : "bg-gray-100 hover:bg-purple-100"
          }`}
        >
          {category.name} ({category.count})
        </button>
      ))}
    </div>
  );
}