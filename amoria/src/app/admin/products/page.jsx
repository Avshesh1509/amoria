"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useProducts } from "@/context/ProductContext";

export default function AdminProductsPage() {
  const { products, deleteProduct } = useProducts();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("Newest");
  const [currentPage, setCurrentPage] = useState(1);

  // Delete Modal States
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const productsPerPage = 5;

  // Filter
  let filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" ||
      product.category === category;

    return matchesSearch && matchesCategory;
  });

  // Sorting
  filteredProducts.sort((a, b) => {
    switch (sortBy) {
      case "A-Z":
        return a.name.localeCompare(b.name);

      case "Z-A":
        return b.name.localeCompare(a.name);

      case "Price Low-High":
        return (
          Number(a.price.replace(/[^\d]/g, "")) -
          Number(b.price.replace(/[^\d]/g, ""))
        );

      case "Price High-Low":
        return (
          Number(b.price.replace(/[^\d]/g, "")) -
          Number(a.price.replace(/[^\d]/g, ""))
        );

      case "Oldest":
        return String(a.id).localeCompare(String(b.id));

      case "Newest":
      default:
        return String(b.id).localeCompare(String(a.id));
    }
  });

  // Pagination
  const totalPages = Math.ceil(
    filteredProducts.length / productsPerPage
  );

  const startIndex =
    (currentPage - 1) * productsPerPage;

  const currentProducts = filteredProducts.slice(
    startIndex,
    startIndex + productsPerPage
  );

  return (
    <div>

      {/* Header */}

      <div className="flex justify-between items-center mb-8">

        <div>

          <h1 className="text-4xl font-bold text-gray-800">
            Products
          </h1>

          <p className="text-gray-500 mt-2">
            Manage all products
          </p>

        </div>

        <Link href="/admin/products/add">
          <button className="bg-purple-700 text-white px-6 py-3 rounded-xl hover:bg-purple-800 transition">
            + Add Product
          </button>
        </Link>

      </div>

      {/* Search Filter Sort */}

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
          <option value="All">All Categories</option>
          <option value="Home Decor">Home Decor</option>
          <option value="Phone Accessories">Phone Accessories</option>
          <option value="Keychains">Keychains</option>
          <option value="Wall Art">Wall Art</option>
          <option value="Jewellery">Jewellery</option>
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

      {/* Table */}

      <div className="bg-white rounded-2xl shadow overflow-hidden">

        <table className="w-full">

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

              currentProducts.map((product) => (

                <tr
                  key={product.id}
                  className="border-b hover:bg-gray-50"
                >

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
                                    <td className="px-6 py-5">
                    {product.category}
                  </td>

                  <td className="px-6 py-5">
                    {product.price}
                  </td>

                  <td className="px-6 py-5">
                    {product.badge || "-"}
                  </td>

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
                          setSelectedProduct(product);
                          setShowDeleteModal(true);
                        }}
                        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
                      >
                        Delete
                      </button>

                    </div>

                  </td>

                </tr>

              ))

            ) : (

              <tr>

                <td
                  colSpan="5"
                  className="text-center py-10 text-gray-500"
                >
                  No Products Found
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

      {/* Delete Confirmation Modal */}

      {showDeleteModal && selectedProduct && (

        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

          <div className="bg-white rounded-2xl shadow-2xl p-8 w-[420px]">

            <h2 className="text-2xl font-bold text-red-600 mb-4">
              Delete Product
            </h2>

            <p className="text-gray-600 mb-6">
              Are you sure you want to delete
              <span className="font-bold">
                {" "}
                "{selectedProduct.name}"
              </span>
              ?
            </p>

            <div className="flex justify-end gap-3">

              <button
                onClick={() => {
                  setShowDeleteModal(false);
                  setSelectedProduct(null);
                }}
                className="px-5 py-2 rounded-lg bg-gray-200 hover:bg-gray-300"
              >
                Cancel
              </button>

              <button
                onClick={() => {
                  deleteProduct(selectedProduct.id);
                  setShowDeleteModal(false);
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
            {/* Pagination */}

      {totalPages > 1 && (

        <div className="flex justify-center items-center gap-3 mt-8">

          <button
            onClick={() =>
              setCurrentPage((prev) =>
                Math.max(prev - 1, 1)
              )
            }
            disabled={currentPage === 1}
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
                  setCurrentPage(index + 1)
                }
                className={`px-4 py-2 rounded-lg transition ${
                  currentPage === index + 1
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
              setCurrentPage((prev) =>
                Math.min(prev + 1, totalPages)
              )
            }
            disabled={currentPage === totalPages}
            className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
          >
            Next
          </button>

        </div>

      )}

    </div>
  );
}