"use client";

import {
  FaBoxOpen,
  FaShoppingCart,
  FaUsers,
  FaRupeeSign,
} from "react-icons/fa";

export default function AdminPage() {
  const stats = [
    {
      title: "Total Products",
      value: 24,
      icon: <FaBoxOpen className="text-3xl text-purple-700" />,
    },
    {
      title: "Total Orders",
      value: 156,
      icon: <FaShoppingCart className="text-3xl text-green-600" />,
    },
    {
      title: "Customers",
      value: 89,
      icon: <FaUsers className="text-3xl text-blue-600" />,
    },
    {
      title: "Revenue",
      value: "₹48,950",
      icon: <FaRupeeSign className="text-3xl text-orange-500" />,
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

      {/* Recent Activity */}
      <div className="mt-10 bg-white rounded-2xl shadow-md p-6">

        <h2 className="text-2xl font-bold mb-6">
          Recent Activity
        </h2>

        <div className="space-y-4">

          <div className="flex justify-between border-b pb-3">
            <span>🛒 New Order Received</span>
            <span className="text-gray-500">2 min ago</span>
          </div>

          <div className="flex justify-between border-b pb-3">
            <span>📦 Ocean Clock Added</span>
            <span className="text-gray-500">10 min ago</span>
          </div>

          <div className="flex justify-between border-b pb-3">
            <span>👤 New Customer Registered</span>
            <span className="text-gray-500">35 min ago</span>
          </div>

          <div className="flex justify-between">
            <span>💰 Order #105 Completed</span>
            <span className="text-gray-500">1 hour ago</span>
          </div>

        </div>

      </div>

    </div>
  );
}