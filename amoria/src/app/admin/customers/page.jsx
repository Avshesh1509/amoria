"use client";

import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/lib/supabase";
import toast from "react-hot-toast";

export default function CustomersPage() {

  // ===============================
  // STATES
  // ===============================

  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  const [selectedCustomer, setSelectedCustomer] =
    useState(null);

  const [showModal, setShowModal] =
    useState(false);

  // ===============================
  // FETCH CUSTOMERS
  // ===============================

  const fetchCustomers = async () => {

    setLoading(true);

    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", {
        ascending: false,
      });

    if (error) {

      console.error(error);

      toast.error("Failed to load customers");

      setLoading(false);

      return;
    }

    // ===============================
    // CREATE UNIQUE CUSTOMERS
    // ===============================

    const map = new Map();

    (data || []).forEach((order) => {

      const email =
        order.customer_email ||
        `guest-${order.id}`;

      if (!map.has(email)) {

        map.set(email, {

          id:
            order.user_id || order.id,

          name:
            order.customer_name ||
            "Unknown Customer",

          email:
            order.customer_email || "-",

          phone:
            order.customer_phone || "-",

          city:
            order.city || "-",

          state:
            order.state || "-",

          joined:
            order.created_at,

          lastOrder:
            order.created_at,

          totalOrders: 1,

          totalSpent:
            Number(order.total || 0),

          orders: [order],

        });

      } else {

        const customer =
          map.get(email);

        customer.totalOrders++;

        customer.totalSpent +=
          Number(order.total || 0);

        customer.orders.push(order);

        if (
          new Date(order.created_at) >
          new Date(customer.lastOrder)
        ) {

          customer.lastOrder =
            order.created_at;

        }

      }

    });

    setCustomers(
      Array.from(map.values())
    );

    setLoading(false);

  };

  useEffect(() => {

    fetchCustomers();

  }, []);

  // ===============================
  // SUMMARY
  // ===============================

  const totalCustomers =
    customers.length;

  const repeatCustomers =
    customers.filter(
      (c) => c.totalOrders > 1
    ).length;

  const newCustomers =
    customers.filter(
      (c) => c.totalOrders === 1
    ).length;

  const totalRevenue =
    customers.reduce(
      (sum, customer) =>
        sum + customer.totalSpent,
      0
    );

  // ===============================
  // SEARCH
  // ===============================

  const filteredCustomers =
    useMemo(() => {

      const text =
        search.toLowerCase();

      return customers.filter(
        (customer) =>
          customer.name
            .toLowerCase()
            .includes(text) ||
          customer.email
            .toLowerCase()
            .includes(text) ||
          customer.phone.includes(text)
      );

    }, [customers, search]);
      // ===============================
  // OPEN CUSTOMER DETAILS
  // ===============================

  const openCustomer = (customer) => {
    setSelectedCustomer(customer);
    setShowModal(true);
  };

  return (
    <div className="space-y-8">

      {/* ===============================
          HEADER
      =============================== */}

      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

        <div>

          <h1 className="text-4xl font-bold text-gray-800">
            Customers
          </h1>

          <p className="text-gray-500 mt-2">
            Manage all your AMORIA customers from one dashboard.
          </p>

        </div>

        <button
          onClick={fetchCustomers}
          className="bg-purple-700 hover:bg-purple-800
          text-white px-6 py-3 rounded-xl
          font-semibold transition shadow-lg"
        >
          ↻ Refresh Customers
        </button>

      </div>

      {/* ===============================
          SUMMARY CARDS
      =============================== */}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

        {/* TOTAL */}

        <div className="bg-white rounded-2xl border shadow-sm p-6">

          <div className="flex justify-between items-center">

            <div>

              <p className="text-sm text-gray-500">
                Total Customers
              </p>

              <h2 className="text-3xl font-bold mt-2">
                {totalCustomers}
              </h2>

            </div>

            <div className="w-14 h-14 rounded-xl bg-purple-100 flex items-center justify-center text-3xl">
              👥
            </div>

          </div>

        </div>

        {/* REPEAT */}

        <div className="bg-white rounded-2xl border shadow-sm p-6">

          <div className="flex justify-between items-center">

            <div>

              <p className="text-sm text-gray-500">
                Repeat Customers
              </p>

              <h2 className="text-3xl font-bold mt-2">
                {repeatCustomers}
              </h2>

            </div>

            <div className="w-14 h-14 rounded-xl bg-green-100 flex items-center justify-center text-3xl">
              💜
            </div>

          </div>

        </div>

        {/* NEW */}

        <div className="bg-white rounded-2xl border shadow-sm p-6">

          <div className="flex justify-between items-center">

            <div>

              <p className="text-sm text-gray-500">
                New Customers
              </p>

              <h2 className="text-3xl font-bold mt-2">
                {newCustomers}
              </h2>

            </div>

            <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center text-3xl">
              ✨
            </div>

          </div>

        </div>

        {/* REVENUE */}

        <div className="bg-white rounded-2xl border shadow-sm p-6">

          <div className="flex justify-between items-center">

            <div>

              <p className="text-sm text-gray-500">
                Total Revenue
              </p>

              <h2 className="text-3xl font-bold mt-2 text-purple-700">
                ₹{totalRevenue.toLocaleString("en-IN")}
              </h2>

            </div>

            <div className="w-14 h-14 rounded-xl bg-yellow-100 flex items-center justify-center text-3xl">
              💰
            </div>

          </div>

        </div>

      </div>

      {/* ===============================
          SEARCH BAR
      =============================== */}

      <div className="bg-white rounded-2xl border shadow-sm p-5">

        <input
          type="text"
          placeholder="🔍 Search customer by name, email or phone..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="w-full border rounded-xl px-5 py-3
          outline-none focus:ring-2
          focus:ring-purple-600"
        />

        <p className="text-sm text-gray-500 mt-4">

          Showing

          <span className="font-semibold text-purple-700 ml-1">
            {filteredCustomers.length}
          </span>

          <span className="ml-1">
            customers
          </span>

        </p>

      </div>
            {/* ===============================
          CUSTOMERS TABLE
      =============================== */}

      <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">

        <div className="overflow-x-auto">

          <table className="w-full min-w-[1100px]">

            <thead className="bg-purple-700 text-white">

              <tr>

                <th className="px-6 py-4 text-left">
                  Customer
                </th>

                <th className="px-6 py-4 text-left">
                  Contact
                </th>

                <th className="px-6 py-4 text-left">
                  Location
                </th>

                <th className="px-6 py-4 text-center">
                  Orders
                </th>

                <th className="px-6 py-4 text-right">
                  Total Spent
                </th>

                <th className="px-6 py-4 text-left">
                  Last Order
                </th>

                <th className="px-6 py-4 text-center">
                  Action
                </th>

              </tr>

            </thead>

            <tbody>

              {loading ? (

                <tr>

                  <td
                    colSpan={7}
                    className="py-16 text-center text-gray-500"
                  >
                    Loading Customers...
                  </td>

                </tr>

              ) : filteredCustomers.length > 0 ? (

                filteredCustomers.map((customer) => (

                  <tr
                    key={customer.email}
                    className="border-b hover:bg-purple-50 transition"
                  >

                    {/* CUSTOMER */}

                    <td className="px-6 py-5">

                      <div className="flex items-center gap-4">

                        <div className="w-12 h-12 rounded-full bg-purple-700 text-white flex items-center justify-center font-bold text-lg">

                          {customer.name.charAt(0).toUpperCase()}

                        </div>

                        <div>

                          <p className="font-semibold text-gray-800">
                            {customer.name}
                          </p>

                          <p className="text-sm text-gray-500">
                            {customer.email}
                          </p>

                        </div>

                      </div>

                    </td>

                    {/* CONTACT */}

                    <td className="px-6 py-5">

                      <span className="text-gray-700">
                        {customer.phone}
                      </span>

                    </td>

                    {/* LOCATION */}

                    <td className="px-6 py-5">

                      <span className="text-gray-700">

                        {customer.city},{" "}

                        {customer.state}

                      </span>

                    </td>

                    {/* ORDERS */}

                    <td className="px-6 py-5 text-center">

                      <span className="inline-flex px-4 py-2 rounded-full bg-blue-100 text-blue-700 font-semibold">

                        {customer.totalOrders}

                      </span>

                    </td>

                    {/* TOTAL SPENT */}

                    <td className="px-6 py-5 text-right font-bold text-purple-700">

                      ₹
                      {customer.totalSpent.toLocaleString("en-IN")}

                    </td>

                    {/* LAST ORDER */}

                    <td className="px-6 py-5">

                      {customer.lastOrder
                        ? new Date(
                            customer.lastOrder
                          ).toLocaleDateString(
                            "en-IN",
                            {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            }
                          )
                        : "-"}

                    </td>

                    {/* ACTION */}

                    <td className="px-6 py-5 text-center">

                      <button
                        onClick={() =>
                          openCustomer(customer)
                        }
                        className="bg-purple-700 hover:bg-purple-800 text-white px-4 py-2 rounded-lg text-sm font-semibold transition"
                      >
                        View Details
                      </button>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>

                  <td
                    colSpan={7}
                    className="py-16 text-center text-gray-500"
                  >

                    No Customers Found

                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>
            {/* ===============================
          CUSTOMER DETAILS MODAL
      =============================== */}

      {showModal && selectedCustomer && (

        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-5"
          onClick={() => setShowModal(false)}
        >

          <div
            className="bg-white rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >

            {/* HEADER */}

            <div className="flex justify-between items-center border-b p-6">

              <div className="flex items-center gap-4">

                <div className="w-16 h-16 rounded-full bg-purple-700 text-white flex items-center justify-center text-2xl font-bold">

                  {selectedCustomer.name
                    ?.charAt(0)
                    ?.toUpperCase()}

                </div>

                <div>

                  <h2 className="text-2xl font-bold">

                    {selectedCustomer.name}

                  </h2>

                  <p className="text-gray-500">

                    {selectedCustomer.email}

                  </p>

                </div>

              </div>

              <button
                onClick={() =>
                  setShowModal(false)
                }
                className="text-3xl font-bold text-gray-500 hover:text-red-500"
              >
                ×
              </button>

            </div>

            {/* CUSTOMER INFO */}

            <div className="grid md:grid-cols-2 gap-6 p-6">

              <div className="bg-gray-50 rounded-2xl p-5">

                <h3 className="font-bold text-lg mb-4">
                  Customer Information
                </h3>

                <div className="space-y-3">

                  <p>
                    <strong>Phone:</strong>{" "}
                    {selectedCustomer.phone}
                  </p>

                  <p>
                    <strong>Email:</strong>{" "}
                    {selectedCustomer.email}
                  </p>

                  <p>
                    <strong>City:</strong>{" "}
                    {selectedCustomer.city}
                  </p>

                  <p>
                    <strong>State:</strong>{" "}
                    {selectedCustomer.state}
                  </p>

                  <p>
                    <strong>Customer Since:</strong>{" "}
                    {selectedCustomer.joined
                      ? new Date(
                          selectedCustomer.joined
                        ).toLocaleDateString("en-IN")
                      : "-"}
                  </p>

                </div>

              </div>

              <div className="bg-purple-50 rounded-2xl p-5">

                <h3 className="font-bold text-lg mb-4">
                  Purchase Summary
                </h3>

                <div className="space-y-3">

                  <p>
                    <strong>Total Orders:</strong>{" "}
                    {selectedCustomer.totalOrders}
                  </p>

                  <p>
                    <strong>Total Spent:</strong>{" "}
                    ₹
                    {selectedCustomer.totalSpent.toLocaleString(
                      "en-IN"
                    )}
                  </p>

                  <p>
                    <strong>Last Order:</strong>{" "}
                    {selectedCustomer.lastOrder
                      ? new Date(
                          selectedCustomer.lastOrder
                        ).toLocaleDateString("en-IN")
                      : "-"}
                  </p>

                </div>

              </div>

            </div>

            {/* ORDER HISTORY */}

            <div className="px-6 pb-6">

              <h3 className="text-xl font-bold mb-4">
                Order History
              </h3>

              <div className="space-y-4">
                                {selectedCustomer.orders?.map(
                  (order, index) => (

                    <div
                      key={index}
                      className="border rounded-2xl p-5 bg-white shadow-sm"
                    >

                      {/* HEADER */}

                      <div className="flex flex-col md:flex-row md:justify-between gap-4">

                        <div>

                          <h4 className="font-bold text-purple-700">

                            Order #
                            {String(order.id).slice(0, 8)}

                          </h4>

                          <p className="text-sm text-gray-500 mt-1">

                            {new Date(
                              order.created_at
                            ).toLocaleDateString(
                              "en-IN",
                              {
                                day: "2-digit",
                                month: "long",
                                year: "numeric",
                              }
                            )}

                          </p>

                        </div>

                        <div className="text-right">

                          <p className="font-bold text-xl text-purple-700">

                            ₹
                            {Number(
                              order.total || 0
                            ).toLocaleString("en-IN")}

                          </p>

                          <span
                            className={`inline-flex mt-2 px-3 py-1 rounded-full text-xs font-semibold ${
                              order.payment_status === "Paid"
                                ? "bg-green-100 text-green-700"
                                : "bg-yellow-100 text-yellow-700"
                            }`}
                          >
                            {order.payment_status}
                          </span>

                        </div>

                      </div>

                      {/* PRODUCTS */}

                      <div className="mt-6">

                        <h5 className="font-semibold mb-3">
                          Products
                        </h5>

                        <div className="space-y-3">

                          {Array.isArray(order.items) &&
                            order.items.map(
                              (item, i) => (

                                <div
                                  key={i}
                                  className="flex items-center gap-4 border rounded-xl p-3"
                                >

                                  <img
                                    src={
                                      item.image ||
                                      "/placeholder.png"
                                    }
                                    alt={item.name}
                                    className="w-14 h-14 rounded-lg object-cover border"
                                  />

                                  <div className="flex-1">

                                    <p className="font-semibold">
                                      {item.name}
                                    </p>

                                    <p className="text-sm text-gray-500">

                                      Qty :
                                      {" "}
                                      {item.quantity}

                                    </p>

                                  </div>

                                  <div className="font-bold text-purple-700">

                                    ₹
                                    {Number(
                                      item.price || 0
                                    ).toLocaleString(
                                      "en-IN"
                                    )}

                                  </div>

                                </div>

                              )
                            )}

                        </div>

                      </div>

                      {/* FOOTER */}

                      <div className="flex flex-wrap justify-between mt-6 pt-4 border-t">

                        <p>

                          <strong>
                            Payment :
                          </strong>

                          {" "}
                          {order.payment_method}

                        </p>

                        <p>

                          <strong>
                            Status :
                          </strong>

                          {" "}
                          {order.status}

                        </p>

                      </div>

                    </div>

                  )
                )}
                              </div>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}