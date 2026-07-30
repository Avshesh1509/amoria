"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import toast from "react-hot-toast";
import { useProducts } from "@/context/ProductContext";
import { supabase } from "@/lib/supabase";

export default function AdminProductsPage() {
  const { products, deleteProduct } = useProducts();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("Newest");
  const [currentPage, setCurrentPage] = useState(1);

  // Local stock values for instant UI update
  const [stockValues, setStockValues] = useState({});

  // Stock loading
  const [stockLoading, setStockLoading] = useState(null);

  // Delete Modal
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const productsPerPage = 5;

  // ==========================================
  // GET CURRENT STOCK
  // ==========================================

  const getStock = (product) => {
    if (stockValues[product.id] !== undefined) {
      return stockValues[product.id];
    }

    return Number(product.stock ?? 0);
  };

  // ==========================================
  // UPDATE STOCK
  // ==========================================

  const updateStock = async (product, change) => {
    const currentStock = getStock(product);

    const newStock = Math.max(
      0,
      currentStock + change
    );

    if (newStock === currentStock) {
      if (change < 0) {
        toast.error("Stock is already 0");
      }

      return;
    }

    setStockLoading(product.id);

    const { error } = await supabase
      .from("products")
      .update({
        stock: newStock,
      })
      .eq("id", product.id);

    setStockLoading(null);

    if (error) {
      console.error("Stock update error:", error);

      toast.error(
        "Stock update failed"
      );

      return;
    }

    // Update UI immediately
    setStockValues((prev) => ({
      ...prev,
      [product.id]: newStock,
    }));

    toast.success(
      `Stock updated: ${newStock}`
    );
  };

  // ==========================================
  // STOCK STATUS
  // ==========================================

  const getStockStatus = (stock) => {
    if (stock === 0) {
      return {
        text: "Out of Stock",
        className:
          "bg-red-100 text-red-700 border-red-300",
      };
    }

    if (stock <= 5) {
      return {
        text: "Low Stock",
        className:
          "bg-yellow-100 text-yellow-700 border-yellow-300",
      };
    }

    return {
      text: "In Stock",
      className:
        "bg-green-100 text-green-700 border-green-300",
    };
  };

  // ==========================================
  // SEARCH + CATEGORY
  // ==========================================

  let filteredProducts = products.filter(
    (product) => {
      const matchesSearch =
        product.name
          ?.toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const matchesCategory =
        category === "All" ||
        product.category === category;

      return (
        matchesSearch &&
        matchesCategory
      );
    }
  );

  // ==========================================
  // SORTING
  // ==========================================

  filteredProducts.sort((a, b) => {
    switch (sortBy) {
      case "A-Z":
        return a.name.localeCompare(
          b.name
        );

      case "Z-A":
        return b.name.localeCompare(
          a.name
        );

      case "Price Low-High":
        return (
          Number(a.price) -
          Number(b.price)
        );

      case "Price High-Low":
        return (
          Number(b.price) -
          Number(a.price)
        );

      case "Oldest":
        return String(a.id).localeCompare(
          String(b.id)
        );

      default:
        return String(b.id).localeCompare(
          String(a.id)
        );
    }
  });

  // ==========================================
  // PAGINATION
  // ==========================================

  const totalPages = Math.ceil(
    filteredProducts.length /
      productsPerPage
  );

  const startIndex =
    (currentPage - 1) *
    productsPerPage;

  const currentProducts =
    filteredProducts.slice(
      startIndex,
      startIndex + productsPerPage
    );

  return (
    <div>

      {/* ======================================
          HEADER
      ====================================== */}

      <div className="flex justify-between items-center mb-8">

        <div>
          <h1 className="text-4xl font-bold text-gray-800">
            Products
          </h1>

          <p className="text-gray-500 mt-2">
            Manage products and inventory
          </p>
        </div>

        <Link href="/admin/products/add">
          <button className="bg-purple-700 text-white px-6 py-3 rounded-xl hover:bg-purple-800 transition">
            + Add Product
          </button>
        </Link>

      </div>

      {/* ======================================
          SEARCH + FILTER + SORT
      ====================================== */}

      <div className="grid md:grid-cols-3 gap-4 mb-6">

        <input
          type="text"
          placeholder="🔍 Search Product..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
          className="border rounded-xl px-5 py-3 focus:ring-2 focus:ring-purple-600 outline-none"
        />

        <select
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            setCurrentPage(1);
          }}
          className="border rounded-xl px-4 py-3 focus:ring-2 focus:ring-purple-600 outline-none"
        >
          <option value="All">
            All Categories
          </option>

          <option value="Home Decor">
            Home Decor
          </option>

          <option value="Phone Accessories">
            Phone Accessories
          </option>

          <option value="Keychains">
            Keychains
          </option>

          <option value="Wall Art">
            Wall Art
          </option>

          <option value="Jewellery">
            Jewellery
          </option>
        </select>

        <select
          value={sortBy}
          onChange={(e) => {
            setSortBy(e.target.value);
            setCurrentPage(1);
          }}
          className="border rounded-xl px-4 py-3 focus:ring-2 focus:ring-purple-600 outline-none"
        >
          <option>Newest</option>
          <option>Oldest</option>
          <option>A-Z</option>
          <option>Z-A</option>
          <option>Price Low-High</option>
          <option>Price High-Low</option>
        </select>

      </div>

      {/* ======================================
          PRODUCTS TABLE
      ====================================== */}

      <div className="bg-white rounded-2xl shadow overflow-hidden">

        <div className="overflow-x-auto">

          <table className="w-full min-w-[1100px]">

            <thead className="bg-purple-700 text-white">

              <tr>

                <th className="text-left px-6 py-4">
                  Product
                </th>

                <th className="text-left px-6 py-4">
                  Category
                </th>

                <th className="text-left px-6 py-4">
                  Price
                </th>

                <th className="text-center px-6 py-4">
                  Stock
                </th>

                <th className="text-center px-6 py-4">
                  Stock Status
                </th>

                <th className="text-left px-6 py-4">
                  Badge
                </th>

                <th className="text-center px-6 py-4">
                  Actions
                </th>

              </tr>

            </thead>

            <tbody>

              {currentProducts.length > 0 ? (

                currentProducts.map(
                  (product) => {

                    const stock =
                      getStock(product);

                    const stockStatus =
                      getStockStatus(stock);

                    const isLoading =
                      stockLoading ===
                      product.id;

                    return (
                      <tr
                        key={product.id}
                        className="border-b hover:bg-gray-50"
                      >

                        {/* PRODUCT */}

                        <td className="px-6 py-5">

                          <div className="flex items-center gap-4">

                            <Image
                              src={product.image}
                              alt={product.name}
                              width={60}
                              height={60}
                              className="rounded-lg border object-cover"
                            />

                            <div>

                              <p className="font-semibold">
                                {product.name}
                              </p>

                              <p className="text-sm text-gray-500">
                                ID: {product.id}
                              </p>

                            </div>

                          </div>

                        </td>

                        {/* CATEGORY */}

                        <td className="px-6 py-5">
                          {product.category}
                        </td>

                        {/* PRICE */}

                        <td className="px-6 py-5 font-semibold text-purple-700">
                          ₹
                          {Number(
                            product.price
                          ).toLocaleString(
                            "en-IN"
                          )}
                        </td>

                        {/* STOCK */}

                        <td className="px-6 py-5">

                          <div className="flex items-center justify-center gap-3">

                            {/* DECREASE */}

                            <button
                              disabled={
                                isLoading ||
                                stock === 0
                              }
                              onClick={() =>
                                updateStock(
                                  product,
                                  -1
                                )
                              }
                              className="w-9 h-9 rounded-lg bg-red-100 text-red-700 font-bold text-xl hover:bg-red-200 disabled:opacity-40 disabled:cursor-not-allowed"
                            >
                              −
                            </button>

                            {/* NUMBER */}

                            <span className="min-w-[40px] text-center text-lg font-bold">
                              {isLoading
                                ? "..."
                                : stock}
                            </span>

                            {/* INCREASE */}

                            <button
                              disabled={isLoading}
                              onClick={() =>
                                updateStock(
                                  product,
                                  1
                                )
                              }
                              className="w-9 h-9 rounded-lg bg-green-100 text-green-700 font-bold text-xl hover:bg-green-200 disabled:opacity-40 disabled:cursor-not-allowed"
                            >
                              +
                            </button>

                          </div>

                        </td>

                        {/* STOCK STATUS */}

                        <td className="px-6 py-5 text-center">

                          <span
                            className={`inline-block px-3 py-2 rounded-full border text-xs font-bold ${stockStatus.className}`}
                          >
                            {stockStatus.text}
                          </span>

                          {stock > 0 &&
                            stock <= 5 && (
                              <p className="text-xs text-yellow-600 mt-1">
                                ⚠️ Only{" "}
                                {stock} left
                              </p>
                            )}

                        </td>

                        {/* BADGE */}

                        <td className="px-6 py-5">
                          {product.badge ||
                            "-"}
                        </td>

                        {/* ACTIONS */}

                        <td className="px-6 py-5">

                          <div className="flex justify-center gap-3">

                            <Link
                              href={`/admin/products/edit/${product.id}`}
                            >
                              <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition">
                                Edit
                              </button>
                            </Link>

                            <button
                              onClick={() => {
                                setSelectedProduct(
                                  product
                                );
                                setShowDeleteModal(
                                  true
                                );
                              }}
                              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
                            >
                              Delete
                            </button>

                          </div>

                        </td>

                      </tr>
                    );
                  }
                )

              ) : (

                <tr>

                  <td
                    colSpan="7"
                    className="text-center py-10 text-gray-500"
                  >
                    No Products Found
                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

      {/* ======================================
          DELETE MODAL
      ====================================== */}

      {showDeleteModal &&
        selectedProduct && (

          <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

            <div className="bg-white rounded-2xl shadow-xl p-8 w-[420px]">

              <h2 className="text-2xl font-bold text-red-600 mb-4">
                Delete Product
              </h2>

              <p className="text-gray-600 mb-6">

                Are you sure you want to
                delete

                <span className="font-bold">
                  {" "}
                  "{selectedProduct.name}"
                </span>
                ?

              </p>

              <div className="flex justify-end gap-3">

                <button
                  onClick={() => {
                    setShowDeleteModal(
                      false
                    );
                    setSelectedProduct(null);
                  }}
                  className="px-5 py-2 rounded-lg bg-gray-200 hover:bg-gray-300"
                >
                  Cancel
                </button>

                <button
                  onClick={async () => {

                    const success =
                      await deleteProduct(
                        selectedProduct.id
                      );

                    if (success) {
                      toast.success(
                        "Product Deleted Successfully 🎉"
                      );
                    } else {
                      toast.error(
                        "Failed To Delete Product"
                      );
                    }

                    setShowDeleteModal(
                      false
                    );

                    setSelectedProduct(null);

                  }}
                  className="px-5 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white"
                >
                  Delete
                </button>

              </div>

            </div>

          </div>
        )}

      {/* ======================================
          PAGINATION
      ====================================== */}

      {totalPages > 1 && (

        <div className="flex justify-center items-center gap-3 mt-8">

          <button
            onClick={() =>
              setCurrentPage(
                (prev) =>
                  Math.max(
                    prev - 1,
                    1
                  )
              )
            }
            disabled={
              currentPage === 1
            }
            className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
          >
            Previous
          </button>

          {Array.from(
            { length: totalPages },
            (_, index) => (

              <button
                key={index}
                onClick={() =>
                  setCurrentPage(
                    index + 1
                  )
                }
                className={`px-4 py-2 rounded-lg transition ${
                  currentPage ===
                  index + 1
                    ? "bg-purple-700 text-white"
                    : "bg-gray-200 hover:bg-gray-300"
                }`}
              >
                {index + 1}
              </button>

            )
          )}

          <button
            onClick={() =>
              setCurrentPage(
                (prev) =>
                  Math.min(
                    prev + 1,
                    totalPages
                  )
              )
            }
            disabled={
              currentPage === totalPages
            }
            className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
          >
            Next
          </button>

        </div>

      )}

    </div>
  );
}