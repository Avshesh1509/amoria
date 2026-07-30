"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { FaThLarge, FaList } from "react-icons/fa";

import { useProducts } from "@/context/ProductContext";
import { useSearch } from "@/context/SearchContext";
import { useCategory } from "@/context/CategoryContext";
import { useSort } from "@/context/SortContext";

import ProductCard from "./ProductCard";
import CategoryFilter from "./CategoryFilter";
import SortDropdown from "./SortDropdown";
import PriceFilter from "./PriceFilter";
import RatingFilter from "./RatingFilter";
import BadgeFilter from "./BadgeFilter";
import QuickViewModal from "./QuickViewModal";

export default function Products() {
  const { products = [] } = useProducts();
  const { search = "" } = useSearch();
  const { selectedCategory = "All" } = useCategory();
  const { sortBy } = useSort();

  // -----------------------------
  // FILTER STATES
  // -----------------------------

  const [selectedPrice, setSelectedPrice] = useState("All");
  const [selectedRating, setSelectedRating] = useState("All");
  const [selectedBadge, setSelectedBadge] = useState("All");

  // -----------------------------
  // PRODUCT STATES
  // -----------------------------

  const [visibleProducts, setVisibleProducts] = useState(6);

  const [view, setView] = useState("grid");

  // -----------------------------
  // MOBILE FILTER
  // -----------------------------

  const [showFilters, setShowFilters] = useState(false);

  // -----------------------------
  // QUICK VIEW
  // -----------------------------

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  // -----------------------------
  // RESET LOAD MORE
  // -----------------------------

  useEffect(() => {
    setVisibleProducts(6);
  }, [
    search,
    selectedCategory,
    selectedPrice,
    selectedRating,
    selectedBadge,
    sortBy,
  ]);

  // -----------------------------
  // FILTER PRODUCTS
  // -----------------------------

  const filteredProducts = products.filter((product) => {
    const productName = String(product?.name || "").toLowerCase();

    const searchText = String(search || "").toLowerCase();

    const matchesSearch = productName.includes(searchText);

    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    const price = Number(product?.price || 0);

    const matchesPrice =
      selectedPrice === "All" ||
      (selectedPrice === "Under ₹500" && price < 500) ||
      (selectedPrice === "₹500 - ₹1000" &&
        price >= 500 &&
        price <= 1000) ||
      (selectedPrice === "Above ₹1000" && price > 1000);

    const rating = Number(product?.rating || 0);

    const matchesRating =
      selectedRating === "All" ||
      (selectedRating === "4★ & Above" && rating >= 4) ||
      (selectedRating === "3★ & Above" && rating >= 3);

    const matchesBadge =
      selectedBadge === "All" ||
      product?.badge === selectedBadge;

    return (
      matchesSearch &&
      matchesCategory &&
      matchesPrice &&
      matchesRating &&
      matchesBadge
    );
  });

  // -----------------------------
  // SORT
  // -----------------------------

  const sortedProducts = [...filteredProducts];

  if (sortBy === "lowToHigh") {
    sortedProducts.sort(
      (a, b) =>
        Number(a?.price || 0) -
        Number(b?.price || 0)
    );
  }

  if (sortBy === "highToLow") {
    sortedProducts.sort(
      (a, b) =>
        Number(b?.price || 0) -
        Number(a?.price || 0)
    );
  }

  // -----------------------------
  // CLEAR FILTERS
  // -----------------------------

  const clearFilters = () => {
    setSelectedPrice("All");
    setSelectedRating("All");
    setSelectedBadge("All");
    setVisibleProducts(6);
  };

  // -----------------------------
  // QUICK VIEW
  // -----------------------------

  const openQuickView = (product) => {
    setSelectedProduct(product);
    setIsQuickViewOpen(true);
  };

  const closeQuickView = () => {
    setSelectedProduct(null);
    setIsQuickViewOpen(false);
  };

  return (
    <section className="relative min-h-screen bg-[#faf7f5] py-16 overflow-hidden">

      {/* =========================
          BACKGROUND DECORATIONS
      ========================= */}

      <Image
        src="/decorations/gold-top-left.png"
        alt=""
        width={180}
        height={180}
        className="absolute top-0 left-0 opacity-20 pointer-events-none select-none"
      />

      <Image
        src="/decorations/flower-bottom-left.png"
        alt=""
        width={170}
        height={170}
        className="absolute bottom-0 left-0 opacity-10 pointer-events-none select-none"
      />

      <Image
        src="/decorations/gold-bottom-right.png"
        alt=""
        width={170}
        height={170}
        className="absolute bottom-0 right-0 opacity-10 pointer-events-none select-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">

        {/* =========================
            PAGE HEADING
        ========================= */}

        <div className="text-center mb-10 sm:mb-14">

          <span className="inline-block bg-purple-100 text-purple-700 px-4 sm:px-5 py-2 rounded-full font-semibold text-sm">
            ✨ Premium Resin Collection
          </span>

          <h1 className="mt-5 text-3xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
            Luxury Handmade
            <br />
            Resin Art Collection
          </h1>

          <p className="mt-5 max-w-2xl mx-auto text-sm sm:text-lg leading-7 sm:leading-8 text-gray-500 px-2">
            Discover handcrafted resin creations designed with elegance,
            premium materials and timeless craftsmanship.
          </p>

        </div>

        {/* =========================
            MOBILE FILTER BUTTON
        ========================= */}

        <div className="lg:hidden mb-6">

          <button
            type="button"
            onClick={() => setShowFilters(true)}
            className="w-full bg-white border border-gray-200 rounded-2xl px-5 py-4 shadow-sm flex items-center justify-between active:scale-[0.98] transition"
          >

            <div className="flex items-center gap-3">

              <div className="w-11 h-11 rounded-xl bg-purple-100 flex items-center justify-center text-xl">
                ⚙️
              </div>

              <div className="text-left">

                <p className="font-bold text-gray-900">
                  Filters
                </p>

                <p className="text-xs text-gray-500">
                  Sort, Price, Rating & Category
                </p>

              </div>

            </div>

            <span className="text-purple-700 text-xl">
              →
            </span>

          </button>

        </div>

        {/* =========================
            DESKTOP FILTER PANEL
        ========================= */}

        <div className="hidden lg:block bg-white/90 backdrop-blur-xl rounded-[35px] border border-white shadow-[0_10px_50px_rgba(0,0,0,0.08)] p-8 lg:p-10 mb-12">

          <div className="flex items-center justify-between flex-wrap gap-4 mb-8">

            <div>

              <h2 className="text-3xl font-bold text-gray-900">
                Explore Our Collection
              </h2>

              <p className="text-gray-500 mt-2">
                Find the perfect handmade resin artwork.
              </p>

            </div>

            <div className="flex gap-3 flex-wrap">

              <span className="bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-medium">
                🌸 Handmade
              </span>

              <span className="bg-pink-100 text-pink-700 px-4 py-2 rounded-full text-sm font-medium">
                ✨ Premium
              </span>

              <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium">
                🎁 Customizable
              </span>

            </div>

          </div>

          {/* DESKTOP FILTERS */}

          <div className="grid grid-cols-5 gap-5">

            <div className="bg-[#faf7f5] rounded-2xl p-5">
              <h3 className="font-bold text-gray-900 mb-4">
                Category
              </h3>

              <CategoryFilter />
            </div>

            <div className="bg-[#faf7f5] rounded-2xl p-5">
              <h3 className="font-bold text-gray-900 mb-4">
                Sort
              </h3>

              <SortDropdown />
            </div>

            <div className="bg-[#faf7f5] rounded-2xl p-5">
              <h3 className="font-bold text-gray-900 mb-4">
                Price
              </h3>

              <PriceFilter
                selectedPrice={selectedPrice}
                setSelectedPrice={setSelectedPrice}
              />
            </div>

            <div className="bg-[#faf7f5] rounded-2xl p-5">
              <h3 className="font-bold text-gray-900 mb-4">
                Rating
              </h3>

              <RatingFilter
                selectedRating={selectedRating}
                setSelectedRating={setSelectedRating}
              />
            </div>

            <div className="bg-[#faf7f5] rounded-2xl p-5">
              <h3 className="font-bold text-gray-900 mb-4">
                Collection
              </h3>

              <BadgeFilter
                selectedBadge={selectedBadge}
                setSelectedBadge={setSelectedBadge}
              />
            </div>

          </div>

          {/* DESKTOP BOTTOM */}

          <div className="flex justify-between items-center mt-10">

            <button
              type="button"
              onClick={clearFilters}
              className="bg-red-500 hover:bg-red-600 text-white px-7 py-3 rounded-xl font-semibold transition shadow-lg"
            >
              Clear Filters
            </button>

            <div className="flex items-center gap-4">

              <span className="text-gray-600">
                View
              </span>

              <div className="flex rounded-xl overflow-hidden shadow border">

                <button
                  type="button"
                  onClick={() => setView("grid")}
                  className={`px-5 py-3 transition ${
                    view === "grid"
                      ? "bg-purple-700 text-white"
                      : "bg-white text-gray-700"
                  }`}
                >
                  <FaThLarge />
                </button>

                <button
                  type="button"
                  onClick={() => setView("list")}
                  className={`px-5 py-3 transition ${
                    view === "list"
                      ? "bg-purple-700 text-white"
                      : "bg-white text-gray-700"
                  }`}
                >
                  <FaList />
                </button>

              </div>

            </div>

          </div>

        </div>
                {/* =========================
            MOBILE FILTER DRAWER
        ========================= */}

        {showFilters && (
          <div className="lg:hidden fixed inset-0 z-[100]">

            {/* Background Overlay */}
            <div
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={() => setShowFilters(false)}
            />

            {/* Drawer */}
            <div className="absolute right-0 top-0 h-full w-[88%] max-w-md bg-[#faf7f5] shadow-2xl overflow-y-auto">

              {/* Drawer Header */}
              <div className="sticky top-0 z-20 bg-white border-b border-gray-200 px-5 py-4 flex items-center justify-between">

                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    Filters
                  </h2>

                  <p className="text-xs text-gray-500 mt-1">
                    Refine your products
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setShowFilters(false)}
                  className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-xl text-gray-700 hover:bg-gray-200"
                >
                  ✕
                </button>

              </div>

              {/* Drawer Content */}
              <div className="p-5 space-y-5">

                {/* Category */}
                <div className="bg-white rounded-2xl p-5 shadow-sm">

                  <div className="flex items-center justify-between mb-4">

                    <h3 className="font-bold text-gray-900">
                      📂 Category
                    </h3>

                  </div>

                  <CategoryFilter />

                </div>

                {/* Sort */}
                <div className="bg-white rounded-2xl p-5 shadow-sm">

                  <h3 className="font-bold text-gray-900 mb-4">
                    ↕️ Sort By
                  </h3>

                  <SortDropdown />

                </div>

                {/* Price */}
                <div className="bg-white rounded-2xl p-5 shadow-sm">

                  <h3 className="font-bold text-gray-900 mb-4">
                    💰 Price
                  </h3>

                  <PriceFilter
                    selectedPrice={selectedPrice}
                    setSelectedPrice={setSelectedPrice}
                  />

                </div>

                {/* Rating */}
                <div className="bg-white rounded-2xl p-5 shadow-sm">

                  <h3 className="font-bold text-gray-900 mb-4">
                    ⭐ Rating
                  </h3>

                  <RatingFilter
                    selectedRating={selectedRating}
                    setSelectedRating={setSelectedRating}
                  />

                </div>

                {/* Collection */}
                <div className="bg-white rounded-2xl p-5 shadow-sm">

                  <h3 className="font-bold text-gray-900 mb-4">
                    🏷️ Collection
                  </h3>

                  <BadgeFilter
                    selectedBadge={selectedBadge}
                    setSelectedBadge={setSelectedBadge}
                  />

                </div>

              </div>

              {/* Drawer Bottom */}
              <div className="sticky bottom-0 bg-white border-t border-gray-200 p-5 flex gap-3">

                <button
                  type="button"
                  onClick={clearFilters}
                  className="flex-1 py-3 rounded-xl border-2 border-red-500 text-red-500 font-semibold hover:bg-red-50 transition"
                >
                  Clear
                </button>

                <button
                  type="button"
                  onClick={() => setShowFilters(false)}
                  className="flex-[2] py-3 rounded-xl bg-gradient-to-r from-purple-700 to-pink-500 text-white font-semibold shadow-lg"
                >
                  Show {sortedProducts.length} Products
                </button>

              </div>

            </div>

          </div>
        )}

        {/* =========================
            PRODUCT COUNT + VIEW
        ========================= */}

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-5 mb-8">

          <div>

            <h3 className="text-xl sm:text-2xl font-bold text-gray-900">

              Showing

              <span className="text-purple-700 mx-2">
                {sortedProducts.length}
              </span>

              Products

            </h3>

            <p className="text-gray-500 text-sm mt-1">
              Explore our latest handcrafted resin creations.
            </p>

          </div>

          {/* Desktop View Switch */}
          <div className="flex items-center gap-3">

            <span className="hidden sm:block text-sm text-gray-500">
              View
            </span>

            <div className="flex rounded-xl overflow-hidden shadow-sm border border-gray-200">

              <button
                type="button"
                onClick={() => setView("grid")}
                className={`px-4 py-3 transition ${
                  view === "grid"
                    ? "bg-purple-700 text-white"
                    : "bg-white text-gray-700"
                }`}
              >
                <FaThLarge />
              </button>

              <button
                type="button"
                onClick={() => setView("list")}
                className={`px-4 py-3 transition ${
                  view === "list"
                    ? "bg-purple-700 text-white"
                    : "bg-white text-gray-700"
                }`}
              >
                <FaList />
              </button>

            </div>

          </div>

        </div>

        {/* =========================
            ACTIVE FILTERS
        ========================= */}

        {(selectedCategory !== "All" ||
          selectedPrice !== "All" ||
          selectedRating !== "All" ||
          selectedBadge !== "All") && (

          <div className="flex flex-wrap gap-2 mb-8">

            <span className="text-sm font-semibold text-gray-600 flex items-center">
              Active:
            </span>

            {selectedCategory !== "All" && (
              <button
                type="button"
                className="bg-purple-100 text-purple-700 px-3 py-2 rounded-full text-xs font-semibold"
              >
                📂 {selectedCategory}
              </button>
            )}

            {selectedPrice !== "All" && (
              <button
                type="button"
                onClick={() => setSelectedPrice("All")}
                className="bg-green-100 text-green-700 px-3 py-2 rounded-full text-xs font-semibold"
              >
                💰 {selectedPrice} ✕
              </button>
            )}

            {selectedRating !== "All" && (
              <button
                type="button"
                onClick={() => setSelectedRating("All")}
                className="bg-yellow-100 text-yellow-700 px-3 py-2 rounded-full text-xs font-semibold"
              >
                ⭐ {selectedRating} ✕
              </button>
            )}

            {selectedBadge !== "All" && (
              <button
                type="button"
                onClick={() => setSelectedBadge("All")}
                className="bg-pink-100 text-pink-700 px-3 py-2 rounded-full text-xs font-semibold"
              >
                🏷️ {selectedBadge} ✕
              </button>
            )}

          </div>

        )}

        {/* =========================
            PRODUCTS GRID
        ========================= */}

        <div
          className={
            view === "grid"
              ? "grid grid-cols-2 sm:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8"
              : "flex flex-col gap-6"
          }
        >

          {sortedProducts.length === 0 ? (

            <div className="col-span-full">

              <div className="bg-white rounded-[30px] shadow-lg py-20 px-6 text-center">

                <div className="text-6xl sm:text-7xl mb-5">
                  😔
                </div>

                <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
                  No Products Found
                </h2>

                <p className="text-gray-500 mt-3 text-sm sm:text-base">
                  Try changing filters or search keywords.
                </p>

                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-6 bg-purple-700 hover:bg-purple-800 text-white px-6 py-3 rounded-xl font-semibold transition"
                >
                  Clear Filters
                </button>

              </div>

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
                  stock={product.stock} 
                  view={view}
                  onQuickView={openQuickView}
                />

              ))

          )}

        </div>
                {/* =========================
            LOAD MORE
        ========================= */}

        {visibleProducts < sortedProducts.length && (

          <div className="flex justify-center mt-12 sm:mt-16">

            <button
              type="button"
              onClick={() =>
                setVisibleProducts((prev) => prev + 6)
              }
              className="group relative overflow-hidden px-7 sm:px-10 py-3.5 sm:py-4 rounded-2xl bg-gradient-to-r from-purple-700 via-purple-600 to-pink-500 text-white font-bold text-base sm:text-lg shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300"
            >

              <span className="relative z-10 flex items-center gap-3">

                Load More Products

                <span className="group-hover:translate-x-2 transition-transform duration-300">
                  →
                </span>

              </span>

              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition duration-300" />

            </button>

          </div>

        )}

        {/* =========================
            END COLLECTION MESSAGE
        ========================= */}

        {sortedProducts.length > 0 &&
          visibleProducts >= sortedProducts.length && (

          <div className="text-center mt-12">

            <p className="text-sm text-gray-500">
              ✨ You've reached the end of our collection.
            </p>

          </div>

        )}

      </div>

      {/* =========================
          QUICK VIEW MODAL
      ========================= */}

      <QuickViewModal
        product={selectedProduct}
        isOpen={isQuickViewOpen}
        onClose={closeQuickView}
      />

    </section>
  );
}