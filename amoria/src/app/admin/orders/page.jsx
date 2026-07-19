"use client";

import { useState } from "react";
import { useOrders } from "@/context/OrderContext";

export default function OrdersPage() {
  const { orders, updateOrderStatus } = useOrders();

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  const filteredOrders = orders.filter((order) => {

    const matchesSearch =
      order.customer
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      order.id
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesStatus =
      status === "All" ||
      order.status === status;

    return matchesSearch && matchesStatus;

  });

  return (

    <div>

      {/* Heading */}

      <div className="mb-8">

        <h1 className="text-4xl font-bold text-gray-800">
          Orders
        </h1>

        <p className="text-gray-500 mt-2">
          Manage all customer orders
        </p>

      </div>

      {/* Search & Filter */}

      <div className="grid md:grid-cols-2 gap-4 mb-6">

        <input
          type="text"
          placeholder="🔍 Search Order..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="border rounded-xl px-5 py-3 outline-none focus:ring-2 focus:ring-purple-600"
        />

        <select
          value={status}
          onChange={(e) =>
            setStatus(e.target.value)
          }
          className="border rounded-xl px-5 py-3 outline-none focus:ring-2 focus:ring-purple-600"
        >

          <option>All</option>
          <option>Pending</option>
          <option>Processing</option>
          <option>Shipped</option>
          <option>Delivered</option>

        </select>

      </div>

      {/* Orders Table */}

      <div className="bg-white rounded-2xl shadow overflow-hidden">

        <table className="w-full">

          <thead className="bg-purple-700 text-white">

            <tr>

              <th className="px-6 py-4 text-left">
                Order ID
              </th>

              <th className="px-6 py-4 text-left">
                Customer
              </th>

              <th className="px-6 py-4 text-left">
                Product
              </th>

              <th className="px-6 py-4 text-left">
                Amount
              </th>

              <th className="px-6 py-4 text-left">
                Status
              </th>

              <th className="px-6 py-4 text-left">
                Date
              </th>

            </tr>

          </thead>

          <tbody>
                      {filteredOrders.length > 0 ? (

            filteredOrders.map((order) => (

              <tr
                key={order.id}
                className="border-b hover:bg-gray-50"
              >

                <td className="px-6 py-5 font-semibold">
                  {order.id}
                </td>

                <td className="px-6 py-5">
                  {order.customer}
                </td>

                <td className="px-6 py-5">
                  {order.product}
                </td>

                <td className="px-6 py-5 font-semibold text-purple-700">
                  {order.amount}
                </td>

                <td className="px-6 py-5">
                    <select
                    value={order.status}
                    onChange={(e) =>
                        updateOrderStatus(order.id, e.target.value)
                    }
                    className={`w-full px-3 py-2 rounded-lg border text-sm font-semibold outline-none
                        ${
                            order.status === "Pending"
                            ? "bg-red-100 text-red-700 border-red-300"
                            : order.status === "Processing"
                            ? "bg-yellow-100 text-yellow-700 border-yellow-300"
                            : order.status === "Shipped"
                            ? "bg-blue-100 text-blue-700 border-blue-300"
                            : "bg-green-100 text-green-700 border-green-300"
                        }`}
                    >
                        <option value="Pending">Pending</option>
                        <option value="Processing">Processing</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                    </select>
                </td>

                <td className="px-6 py-5">
                  {order.date}
                </td>

              </tr>

            ))

          ) : (

            <tr>

              <td
                colSpan="6"
                className="text-center py-10 text-gray-500"
              >
                No Orders Found
              </td>

            </tr>

          )}

          </tbody>

        </table>

      </div>

    </div>
  );
}