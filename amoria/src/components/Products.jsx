"use client";

import { useState, useEffect } from "react";
import { FaThLarge, FaList } from "react-icons/fa";

import { useProducts } from "@/context/ProductContext";
import ProductCard from "./ProductCard";
import CategoryFilter from "./CategoryFilter";
import SortDropdown from "./SortDropdown";
import PriceFilter from "./PriceFilter";
import RatingFilter from "./RatingFilter";
import BadgeFilter from "./BadgeFilter";

import { useSearch } from "@/context/SearchContext";
import { useCategory } from "@/context/CategoryContext";
import { useSort } from "@/context/SortContext";
import QuickViewModal from "./QuickViewModal";

export default function Products() {
  const { search } = useSearch();
  const { selectedCategory } = useCategory();
  const { sortBy } = useSort();

  const { products } = useProducts();

  const [selectedPrice, setSelectedPrice] = useState("All");
  const [selectedRating, setSelectedRating] = useState("All");
  const [selectedBadge, setSelectedBadge] = useState("All");

  // Load More
  const [visibleProducts, setVisibleProducts] = useState(6);

  // Grid / List View
  const [view, setView] = useState("grid");
  const [selectedProduct, setSelectedProduct] = useState(null);

  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  useEffect(() => {
    setVisibleProducts(6);
  }, [
    search,
    selectedCategory,
    selectedPrice,
    selectedRating,
    selectedBadge,
  ]);

  // Filters
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    const price = Number(product.price.replace(/[₹,]/g, ""));

    const matchesPrice =
      selectedPrice === "All" ||
      (selectedPrice === "Under ₹500" && price < 500) ||
      (selectedPrice === "₹500 - ₹1000" &&
        price >= 500 &&
        price <= 1000) ||
      (selectedPrice === "Above ₹1000" && price > 1000);

    const matchesRating =
      selectedRating === "All" ||
      (selectedRating === "4★ & Above" &&
        Number(product.rating || 0) >= 4) ||
      (selectedRating === "3★ & Above" &&
        Number(product.rating || 0) >= 3);

    const matchesBadge =
      selectedBadge === "All" ||
      product.badge === selectedBadge;

    return (
      matchesSearch &&
      matchesCategory &&
      matchesPrice &&
      matchesRating &&
      matchesBadge
    );
  });

  // Sorting
  const sortedProducts = [...filteredProducts];

  if (sortBy === "lowToHigh") {
    sortedProducts.sort(
      (a, b) =>
        Number(a.price.replace(/[₹,]/g, "")) -
        Number(b.price.replace(/[₹,]/g, ""))
    );
  }

  if (sortBy === "highToLow") {
    sortedProducts.sort(
      (a, b) =>
        Number(b.price.replace(/[₹,]/g, "")) -
        Number(a.price.replace(/[₹,]/g, ""))
    );
  }

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-14">

          <h2 className="text-5xl font-bold text-purple-700">
            Our Products
          </h2>

          <p className="text-gray-500 mt-3">
            Discover our handmade resin collection
          </p>

        </div>

        {/* Filters */}

        <CategoryFilter />

        <SortDropdown />

        <PriceFilter
          selectedPrice={selectedPrice}
          setSelectedPrice={setSelectedPrice}
        />

        <RatingFilter
          selectedRating={selectedRating}
          setSelectedRating={setSelectedRating}
        />

        <BadgeFilter
          selectedBadge={selectedBadge}
          setSelectedBadge={setSelectedBadge}
        />

        {/* Clear */}

        <div className="flex justify-center mb-8">

          <button
            onClick={() => {
              setSelectedPrice("All");
              setSelectedRating("All");
              setSelectedBadge("All");
              setVisibleProducts(6);
            }}
            className="px-6 py-3 bg-red-500 text-white rounded-xl hover:bg-red-600 transition"
          >
            Clear Filters
          </button>

        </div>

        {/* Count + Active Filters */}

        <div className="flex flex-col lg:flex-row justify-between items-center gap-6 mb-8">

          <h3 className="text-lg font-semibold text-gray-700">
            Showing{" "}
            <span className="text-purple-700 font-bold">
              {sortedProducts.length}
            </span>{" "}
            Products
          </h3>

          <div className="flex flex-wrap gap-2 justify-center">

            {selectedCategory !== "All" && (
              <span className="px-4 py-2 rounded-full bg-purple-100 text-purple-700 text-sm">
                📂 {selectedCategory}
              </span>
            )}

            {selectedPrice !== "All" && (
              <button
                onClick={() => setSelectedPrice("All")}
                className="px-4 py-2 rounded-full bg-green-100 text-green-700 text-sm"
              >
                💰 {selectedPrice} ✕
              </button>
            )}

            {selectedRating !== "All" && (
              <button
                onClick={() => setSelectedRating("All")}
                className="px-4 py-2 rounded-full bg-yellow-100 text-yellow-700 text-sm"
              >
                ⭐ {selectedRating} ✕
              </button>
            )}

            {selectedBadge !== "All" && (
              <button
                onClick={() => setSelectedBadge("All")}
                className="px-4 py-2 rounded-full bg-pink-100 text-pink-700 text-sm"
              >
                🏷️ {selectedBadge} ✕
              </button>
            )}

          </div>

        </div>

        {/* Grid/List Toggle */}

        <div className="flex justify-end mb-10">

          <div className="flex rounded-xl overflow-hidden border shadow">

            <button
              onClick={() => setView("grid")}
              className={`px-5 py-3 transition ${
                view === "grid"
                  ? "bg-purple-700 text-white"
                  : "bg-white"
              }`}
            >
              <FaThLarge />
            </button>

            <button
              onClick={() => setView("list")}
              className={`px-5 py-3 transition ${
                view === "list"
                  ? "bg-purple-700 text-white"
                  : "bg-white"
              }`}
            >
              <FaList />
            </button>

          </div>

        </div>

        {/* Products */}

        <div
          className={
            view === "grid"
              ? "grid md:grid-cols-3 gap-10"
              : "flex flex-col gap-8"
          }
        >

          {sortedProducts.length === 0 ? (

            <div className="text-center col-span-full py-10">

              <h2 className="text-2xl font-bold text-gray-500">
                No Products Found 😔
              </h2>

            </div>

          ) : (

            sortedProducts
              .slice(0, visibleProducts)
              .map((product) => (

                <ProductCard
                  key={product.id}
                  id={product.id}
                  image={product.image}
                  name={product.name}
                  description={product.description}
                  category={product.category}
                  price={product.price}
                  badge={product.badge}
                  rating={product.rating}
                  view={view}
                  onQuickView={(product) => {
                    setSelectedProduct(product);
                    setIsQuickViewOpen(true);
                  }}
                />

              ))

          )}

        </div>

        {/* Load More */}

        {visibleProducts < sortedProducts.length && (

          <div className="flex justify-center mt-12">

            <button
              onClick={() =>
                setVisibleProducts((prev) => prev + 6)
              }
              className="bg-purple-700 hover:bg-purple-800 text-white px-8 py-3 rounded-xl font-semibold transition"
            >
              Load More
            </button>

          </div>

        )}

      </div>

      <QuickViewModal
        product={selectedProduct}
        isOpen={isQuickViewOpen}
        onClose={() => setIsQuickViewOpen(false)}
      />
    </section>
  );
}