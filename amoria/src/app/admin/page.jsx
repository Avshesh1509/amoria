"use client";

import { useEffect, useState } from "react";
import {
  FaBoxOpen,
  FaShoppingCart,
  FaUsers,
  FaRupeeSign,
} from "react-icons/fa";

import { supabase } from "@/lib/supabase";
import { useProducts } from "@/context/ProductContext";
import AdminSalesChart from "@/components/AdminSalesChart";

export default function AdminDashboard() {

  const { products } = useProducts();

  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {

    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", {
        ascending: false,
      });

    if (error) {
      console.error(error);
      return;
    }

    setOrders(data);

  };

  // Dashboard Stats

  const totalProducts = products.length;

  const totalOrders = orders.length;

  const totalCustomers = new Set(

    orders.map(
      (order) => order.customer_email
    )

  ).size;

  const totalRevenue = orders.reduce(

    (sum, order) =>
      sum + Number(order.total || 0),

    0

  );

  // Recent Orders

  const recentOrders = orders.slice(0, 5);

  // Analytics

  const latestProduct =
    products.length > 0
      ? products[0]
      : null;

  const topSellingProduct =
    products.length > 0
      ? products[0]
      : null;

  const averageOrderValue =
    totalOrders > 0
      ? Math.round(
          totalRevenue / totalOrders
        )
      : 0;

  const cards = [

    {
      title: "Total Products",
      value: totalProducts,
      icon: <FaBoxOpen size={28} />,
      color: "bg-blue-500",
    },

    {
      title: "Total Orders",
      value: totalOrders,
      icon: <FaShoppingCart size={28} />,
      color: "bg-green-500",
    },

    {
      title: "Customers",
      value: totalCustomers,
      icon: <FaUsers size={28} />,
      color: "bg-orange-500",
    },

    {
      title: "Revenue",
      value: `₹${totalRevenue}`,
      icon: <FaRupeeSign size={28} />,
      color: "bg-purple-600",
    },

  ];

  return (

    <div>
            {/* Heading */}

      <div className="mb-10">

        <h1 className="text-4xl font-bold text-gray-800">
          Admin Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Welcome back 👋
        </p>

      </div>

      {/* Dashboard Cards */}

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">

        {cards.map((card, index) => (

          <div
            key={index}
            className="bg-white rounded-2xl shadow-lg p-6 flex justify-between items-center hover:shadow-xl transition"
          >

            <div>

              <p className="text-gray-500">
                {card.title}
              </p>

              <h2 className="text-3xl font-bold mt-2">
                {card.value}
              </h2>

            </div>

            <div
              className={`${card.color} w-16 h-16 rounded-2xl flex items-center justify-center text-white`}
            >
              {card.icon}
            </div>

          </div>

        ))}

      </div>

      {/* Sales Chart */}

      <AdminSalesChart orders={orders} />

      {/* Recent Orders */}

      <div className="mt-10 bg-white rounded-2xl shadow-lg overflow-hidden">

        <div className="px-6 py-5 border-b">

          <h2 className="text-2xl font-bold text-gray-800">
            Recent Orders
          </h2>

        </div>

        {recentOrders.length === 0 ? (

          <div className="p-10 text-center text-gray-500">
            No Orders Yet 📦
          </div>

        ) : (

          <table className="w-full">

            <thead className="bg-gray-100">

              <tr>

                <th className="text-left px-6 py-4">
                  Customer
                </th>

                <th className="text-left px-6 py-4">
                  Payment
                </th>

                <th className="text-left px-6 py-4">
                  Status
                </th>

                <th className="text-left px-6 py-4">
                  Total
                </th>

              </tr>

            </thead>

            <tbody>

              {recentOrders.map((order) => (

                <tr
                  key={order.id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="px-6 py-5">

                    <div>

                      <p className="font-semibold">
                        {order.customer_name}
                      </p>

                      <p className="text-sm text-gray-500">
                        {order.customer_email}
                      </p>

                    </div>

                  </td>

                  <td className="px-6 py-5">
                    {order.payment_method}
                  </td>

                  <td className="px-6 py-5">

                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold
                      ${
                        order.status === "Pending"
                          ? "bg-red-100 text-red-700"
                          : order.status === "Processing"
                          ? "bg-yellow-100 text-yellow-700"
                          : order.status === "Shipped"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-green-100 text-green-700"
                      }`}
                    >
                      {order.status}
                    </span>

                  </td>

                  <td className="px-6 py-5 font-bold text-purple-700">
                    ₹{order.total}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        )}

      </div>
            {/* Analytics Widgets */}

      <div className="grid md:grid-cols-3 gap-6 mt-10">

        {/* Top Selling Product */}

        <div className="bg-white rounded-2xl shadow-lg p-6">

          <h3 className="text-lg font-bold text-gray-800 mb-4">
            ⭐ Top Selling Product
          </h3>

          {topSellingProduct ? (

            <>

              <p className="text-xl font-bold text-purple-700">
                {topSellingProduct.name}
              </p>

              <p className="text-gray-500 mt-2">
                {topSellingProduct.category}
              </p>

              <p className="mt-4 text-2xl font-bold">
                ₹{topSellingProduct.price}
              </p>

            </>

          ) : (

            <p className="text-gray-500">
              No Product Available
            </p>

          )}

        </div>

        {/* Latest Product */}

        <div className="bg-white rounded-2xl shadow-lg p-6">

          <h3 className="text-lg font-bold text-gray-800 mb-4">
            🆕 Latest Product
          </h3>

          {latestProduct ? (

            <>

              <p className="text-xl font-bold text-purple-700">
                {latestProduct.name}
              </p>

              <p className="text-gray-500 mt-2">
                {latestProduct.category}
              </p>

              <p className="mt-4 text-2xl font-bold">
                ₹{latestProduct.price}
              </p>

            </>

          ) : (

            <p className="text-gray-500">
              No Product Available
            </p>

          )}

        </div>

        {/* Average Order Value */}

        <div className="bg-white rounded-2xl shadow-lg p-6">

          <h3 className="text-lg font-bold text-gray-800 mb-4">
            📦 Average Order Value
          </h3>

          <p className="text-5xl font-bold text-purple-700">
            ₹{averageOrderValue}
          </p>

          <p className="text-gray-500 mt-3">
            Based on all orders
          </p>

        </div>

      </div>

    </div>
  );
}