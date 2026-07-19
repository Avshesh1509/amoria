"use client";

import {
  FaBoxOpen,
  FaShoppingCart,
  FaUsers,
  FaRupeeSign,
  FaStar,
} from "react-icons/fa";

import { useProducts } from "@/context/ProductContext";

export default function AdminPage() {

  const { products } = useProducts();

  // Total Products
  const totalProducts = products.length;

  // Total Categories
  const totalCategories = new Set(
    products.map((item) => item.category)
  ).size;

  // Best Seller Count
  const bestSeller = products.filter(
    (item) => item.badge === "Best Seller"
  ).length;

  // Average Rating
  const averageRating =
    products.length > 0
      ? (
          products.reduce(
            (sum, item) =>
              sum + Number(item.rating || 0),
            0
          ) / products.length
        ).toFixed(1)
      : 0;

  const stats = [

    {
      title: "Total Products",
      value: totalProducts,
      icon: (
        <FaBoxOpen className="text-3xl text-purple-700" />
      ),
    },

    {
      title: "Categories",
      value: totalCategories,
      icon: (
        <FaShoppingCart className="text-3xl text-green-600" />
      ),
    },

    {
      title: "Best Seller",
      value: bestSeller,
      icon: (
        <FaUsers className="text-3xl text-blue-600" />
      ),
    },

    {
      title: "Average Rating",
      value: averageRating,
      icon: (
        <FaStar className="text-3xl text-yellow-500" />
      ),
    },

  ];

  return (

    <div>

      {/* Heading */}

      <div className="mb-8">

        <h1 className="text-4xl font-bold text-gray-800">
          Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Welcome to AMORIA Admin Panel
        </p>

      </div>

      {/* Stats */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        {stats.map((item, index) => (

          <div
            key={index}
            className="bg-white rounded-2xl shadow-md p-6 flex justify-between items-center hover:shadow-xl transition"
          >

            <div>

              <h3 className="text-gray-500">
                {item.title}
              </h3>

              <h2 className="text-3xl font-bold mt-2">
                {item.value}
              </h2>

            </div>

            {item.icon}

          </div>

        ))}

      </div>
            {/* Recent Products */}

      <div className="mt-10 bg-white rounded-2xl shadow-md p-6">

        <div className="flex justify-between items-center mb-6">

          <h2 className="text-2xl font-bold">
            Recently Added Products
          </h2>

          <span className="text-sm text-gray-500">
            Showing latest 5 products
          </span>

        </div>

        {products.length > 0 ? (

          <div className="space-y-4">

            {[...products]
              .reverse()
              .slice(0, 5)
              .map((product) => (

                <div
                  key={product.id}
                  className="flex justify-between items-center border rounded-xl p-4 hover:bg-gray-50 transition"
                >

                  <div>

                    <h3 className="font-semibold text-lg">
                      {product.name}
                    </h3>

                    <p className="text-sm text-gray-500">
                      {product.category}
                    </p>

                  </div>

                  <div className="text-right">

                    <p className="font-bold text-purple-700">
                      {product.price}
                    </p>

                    <p className="text-sm text-gray-500">
                      {product.badge || "No Badge"}
                    </p>

                  </div>

                </div>

              ))}

          </div>

        ) : (

          <div className="text-center py-12 text-gray-500">

            <FaBoxOpen className="mx-auto text-5xl mb-4 text-gray-300" />

            <p className="text-lg">
              No Products Available
            </p>

            <p className="text-sm">
              Add your first product to see it here.
            </p>

          </div>

        )}

      </div>

    </div>
  );
}
