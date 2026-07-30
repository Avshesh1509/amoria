"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import toast from "react-hot-toast";

export default function OrdersPage() {
  const router = useRouter();

  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [loading, setLoading] = useState(true);

  // =========================
  // FETCH ORDERS
  // =========================

  const fetchOrders = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", {
        ascending: false,
      });

    if (error) {
      console.error(error);
      toast.error("Failed to load orders");
      setLoading(false);
      return;
    }

    setOrders(data || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // =========================
  // UPDATE ORDER STATUS
  // =========================

  const updateOrderStatus = async (id, newStatus) => {
    const { error } = await supabase
      .from("orders")
      .update({
        status: newStatus,
      })
      .eq("id", id);

    if (error) {
      console.error(error);
      toast.error("Status Update Failed");
      return;
    }

    toast.success("Order Status Updated ✅");

    fetchOrders();
  };

  // =========================
  // SUMMARY
  // =========================

  const totalOrders = orders.length;

  const totalRevenue = orders.reduce(
    (sum, order) => {
      return sum + Number(order.total || 0);
    },
    0
  );

  const pendingOrders = orders.filter(
    (order) => order.status === "Pending"
  ).length;

  const shippedOrders = orders.filter(
    (order) => order.status === "Shipped"
  ).length;

  // =========================
  // SEARCH + FILTER
  // =========================

  const filteredOrders = orders.filter((order) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      order.customer_name
        ?.toLowerCase()
        .includes(searchText) ||
      order.customer_email
        ?.toLowerCase()
        .includes(searchText) ||
      String(order.id)
        .toLowerCase()
        .includes(searchText);

    const matchesStatus =
      status === "All" ||
      order.status === status;

    return matchesSearch && matchesStatus;
  });

  // =========================
  // OPEN ORDER DETAILS
  // =========================

  const openOrderDetails = (id) => {
    router.push(`/admin/orders/${id}`);
  };

  return (
    <div className="space-y-8">

      {/* =========================
          HEADER
      ========================= */}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

        <div>
          <h1 className="text-4xl font-bold text-gray-800">
            Orders Dashboard
          </h1>

          <p className="text-gray-500 mt-2">
            Manage and track all AMORIA customer orders.
          </p>
        </div>

        <button
          onClick={fetchOrders}
          className="bg-purple-700 hover:bg-purple-800
          text-white px-6 py-3 rounded-xl
          font-semibold transition shadow-lg"
        >
          ↻ Refresh Orders
        </button>

      </div>

      {/* =========================
          SUMMARY CARDS
      ========================= */}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

        {/* Total Orders */}

        <div className="bg-white rounded-2xl border shadow-sm p-6">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm text-gray-500">
                Total Orders
              </p>

              <h2 className="text-3xl font-bold text-gray-800 mt-2">
                {totalOrders}
              </h2>
            </div>

            <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center text-2xl">
              📦
            </div>

          </div>

        </div>

        {/* Total Revenue */}

        <div className="bg-white rounded-2xl border shadow-sm p-6">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm text-gray-500">
                Total Revenue
              </p>

              <h2 className="text-3xl font-bold text-gray-800 mt-2">
                ₹{totalRevenue.toLocaleString("en-IN")}
              </h2>
            </div>

            <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center text-2xl">
              💰
            </div>

          </div>

        </div>

        {/* Pending */}

        <div className="bg-white rounded-2xl border shadow-sm p-6">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm text-gray-500">
                Pending Orders
              </p>

              <h2 className="text-3xl font-bold text-gray-800 mt-2">
                {pendingOrders}
              </h2>
            </div>

            <div className="w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center text-2xl">
              ⏳
            </div>

          </div>

        </div>

        {/* Shipped */}

        <div className="bg-white rounded-2xl border shadow-sm p-6">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm text-gray-500">
                Shipped Orders
              </p>

              <h2 className="text-3xl font-bold text-gray-800 mt-2">
                {shippedOrders}
              </h2>
            </div>

            <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-2xl">
              🚚
            </div>

          </div>

        </div>

      </div>

      {/* =========================
          SEARCH + FILTER
      ========================= */}

      <div className="bg-white rounded-2xl shadow-sm border p-5">

        <div className="grid md:grid-cols-2 gap-4">

          <input
            type="text"
            placeholder="🔍 Search by customer, email or order ID..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="w-full border rounded-xl px-5 py-3
            outline-none focus:ring-2
            focus:ring-purple-600"
          />

          <select
            value={status}
            onChange={(e) =>
              setStatus(e.target.value)
            }
            className="w-full border rounded-xl px-5 py-3
            outline-none focus:ring-2
            focus:ring-purple-600"
          >

            <option value="All">
              All Orders
            </option>

            <option value="Pending">
              Pending
            </option>

            <option value="Processing">
              Processing
            </option>

            <option value="Shipped">
              Shipped
            </option>

            <option value="Delivered">
              Delivered
            </option>

          </select>

        </div>

        <p className="text-sm text-gray-500 mt-4">
          Showing{" "}
          <span className="font-semibold text-gray-700">
            {filteredOrders.length}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-gray-700">
            {totalOrders}
          </span>{" "}
          orders
        </p>

      </div>

      {/* =========================
          ORDERS TABLE
      ========================= */}

      <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">

        <div className="overflow-x-auto">

          <table className="w-full min-w-[1100px]">

            <thead className="bg-purple-700 text-white">

              <tr>

                <th className="px-5 py-4 text-left">
                  Order
                </th>

                <th className="px-5 py-4 text-left">
                  Customer
                </th>

                <th className="px-5 py-4 text-left">
                  Products
                </th>

                <th className="px-5 py-4 text-left">
                  Payment
                </th>

                <th className="px-5 py-4 text-left">
                  Total
                </th>

                <th className="px-5 py-4 text-left">
                  Status
                </th>

                <th className="px-5 py-4 text-left">
                  Date
                </th>

              </tr>

            </thead>

            <tbody>

              {loading ? (

                <tr>

                  <td
                    colSpan="7"
                    className="text-center py-16 text-gray-500"
                  >
                    Loading orders...
                  </td>

                </tr>

              ) : filteredOrders.length > 0 ? (

                filteredOrders.map((order) => (

                  <tr
                    key={order.id}
                    className="border-b hover:bg-purple-50/30 transition"
                  >

                    {/* ORDER */}

                    <td className="px-5 py-5">

                      <button
                        onClick={() =>
                          openOrderDetails(order.id)
                        }
                        className="text-left group"
                      >

                        <p className="font-bold text-purple-700 group-hover:text-purple-900">
                          #{String(order.id).slice(0, 8)}
                        </p>

                        <p className="text-xs text-gray-400 mt-1 group-hover:text-purple-500">
                          Click to view details →
                        </p>

                        <p className="text-xs text-gray-500 mt-1">
                          {order.payment_method}
                        </p>

                      </button>

                    </td>

                    {/* CUSTOMER */}

                    <td className="px-5 py-5">

                      <div>

                        <p className="font-semibold text-gray-800">
                          {order.customer_name}
                        </p>

                        <p className="text-sm text-gray-500">
                          {order.customer_email}
                        </p>

                        <p className="text-sm text-gray-500">
                          {order.customer_phone}
                        </p>

                      </div>

                    </td>

                    {/* PRODUCTS */}

                    <td className="px-5 py-5">

                      <div className="space-y-1">

                        {Array.isArray(order.items) &&
                          order.items.map(
                            (item, index) => (

                              <p
                                key={index}
                                className="text-sm"
                              >
                                • {item.name}

                                {item.quantity > 1 &&
                                  ` × ${item.quantity}`}
                              </p>

                            )
                          )}

                      </div>

                    </td>

                    {/* PAYMENT */}

                    <td className="px-5 py-5">

                      <p className="font-medium">
                        {order.payment_method}
                      </p>

                      <span
                        className={`inline-block mt-2 px-3 py-1
                        rounded-full text-xs font-semibold
                        ${
                          order.payment_status === "Paid"
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {order.payment_status ||
                          (order.payment_method ===
                          "COD"
                            ? "Pending"
                            : "Paid")}
                      </span>

                    </td>

                    {/* TOTAL */}

                    <td className="px-5 py-5 font-bold text-purple-700">
                      ₹
                      {Number(
                        order.total || 0
                      ).toLocaleString("en-IN")}
                    </td>

                    {/* STATUS */}

                    <td className="px-5 py-5">

                      <select
                        value={
                          order.status ||
                          "Pending"
                        }
                        onChange={(e) =>
                          updateOrderStatus(
                            order.id,
                            e.target.value
                          )
                        }
                        className={`px-3 py-2 rounded-lg border
                        text-sm font-semibold outline-none
                        ${
                          order.status ===
                          "Pending"
                            ? "bg-red-100 text-red-700 border-red-300"
                            : order.status ===
                              "Processing"
                            ? "bg-yellow-100 text-yellow-700 border-yellow-300"
                            : order.status ===
                              "Shipped"
                            ? "bg-blue-100 text-blue-700 border-blue-300"
                            : "bg-green-100 text-green-700 border-green-300"
                        }`}
                      >

                        <option value="Pending">
                          Pending
                        </option>

                        <option value="Processing">
                          Processing
                        </option>

                        <option value="Shipped">
                          Shipped
                        </option>

                        <option value="Delivered">
                          Delivered
                        </option>

                      </select>

                    </td>

                    {/* DATE */}

                    <td className="px-5 py-5 text-sm text-gray-600">

                      {order.created_at
                        ? new Date(
                            order.created_at
                          ).toLocaleDateString(
                            "en-IN"
                          )
                        : "-"}

                    </td>

                  </tr>

                ))

              ) : (

                <tr>

                  <td
                    colSpan="7"
                    className="text-center py-16 text-gray-500"
                  >
                    No Orders Found
                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}