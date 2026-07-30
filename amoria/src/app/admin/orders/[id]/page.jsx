"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import toast from "react-hot-toast";

const STATUS_FLOW = [
  "Pending",
  "Processing",
  "Shipped",
  "Delivered",
];

export default function OrderDetailsPage() {
  const params = useParams();
  const router = useRouter();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  // =========================
  // FETCH ORDER
  // =========================

  const fetchOrder = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .eq("id", params.id)
      .single();

    if (error) {
      console.error(error);
      toast.error("Unable to load order");
      setLoading(false);
      return;
    }

    setOrder(data);
    setLoading(false);
  };

  useEffect(() => {
    if (params?.id) {
      fetchOrder();
    }
  }, [params?.id]);

  // =========================
  // STATUS WORKFLOW
  // =========================

  const currentStatus = order?.status || "Pending";

  const currentIndex =
    STATUS_FLOW.indexOf(currentStatus);

  // Only allow NEXT status
  const nextStatus =
    currentIndex >= 0 &&
    currentIndex < STATUS_FLOW.length - 1
      ? STATUS_FLOW[currentIndex + 1]
      : null;

  // =========================
  // UPDATE STATUS
  // =========================

  const updateStatus = async () => {
    if (!order || !nextStatus || updating) return;

    setUpdating(true);

    const { error } = await supabase
      .from("orders")
      .update({
        status: nextStatus,
      })
      .eq("id", order.id);

    if (error) {
      console.error(error);
      toast.error("Status update failed");
      setUpdating(false);
      return;
    }

    setOrder((prev) => ({
      ...prev,
      status: nextStatus,
    }));

    toast.success(
      `Order marked as ${nextStatus} ✅`
    );

    setUpdating(false);
  };

  // =========================
  // LOADING
  // =========================

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-purple-200 border-t-purple-700 rounded-full animate-spin mx-auto" />

          <p className="mt-4 text-gray-500">
            Loading order details...
          </p>
        </div>
      </div>
    );
  }

  // =========================
  // NOT FOUND
  // =========================

  if (!order) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">

        <h1 className="text-3xl font-bold text-gray-800">
          Order Not Found
        </h1>

        <button
          onClick={() =>
            router.push("/admin/orders")
          }
          className="mt-6 bg-purple-700 hover:bg-purple-800 text-white px-6 py-3 rounded-xl"
        >
          ← Back to Orders
        </button>

      </div>
    );
  }

  // =========================
  // ITEMS
  // =========================

  const items = Array.isArray(order.items)
    ? order.items
    : [];

  // =========================
  // SUBTOTAL
  // =========================

  const subtotal = items.reduce(
    (sum, item) => {
      const price =
        typeof item.price === "string"
          ? Number(
              item.price.replace(
                /[₹,]/g,
                ""
              )
            )
          : Number(item.price || 0);

      return (
        sum +
        price * (item.quantity || 1)
      );
    },
    0
  );

  // =========================
  // STATUS CLASS
  // =========================

  const statusClass =
    currentStatus === "Pending"
      ? "bg-red-100 text-red-700 border-red-300"
      : currentStatus === "Processing"
      ? "bg-yellow-100 text-yellow-700 border-yellow-300"
      : currentStatus === "Shipped"
      ? "bg-blue-100 text-blue-700 border-blue-300"
      : "bg-green-100 text-green-700 border-green-300";

  return (
    <div className="space-y-8">

      {/* =========================
          HEADER
      ========================= */}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">

        <div>

          <button
            onClick={() =>
              router.push("/admin/orders")
            }
            className="text-purple-700 hover:text-purple-900 font-semibold mb-4"
          >
            ← Back to Orders
          </button>

          <h1 className="text-4xl font-bold text-gray-800">
            Order Details
          </h1>

          <p className="text-gray-500 mt-2">
            Order #{String(order.id).slice(0, 8)}
          </p>

        </div>

        {/* =========================
            STATUS CONTROL
        ========================= */}

        <div className="bg-white border shadow-sm rounded-2xl p-5">

          <p className="text-sm text-gray-500 mb-2">
            Order Status
          </p>

          {/* CURRENT STATUS */}

          <div
            className={`px-5 py-3 rounded-xl border font-semibold ${statusClass}`}
          >
            {currentStatus}
          </div>

          {/* NEXT STATUS BUTTON */}

          {nextStatus ? (
            <button
              onClick={updateStatus}
              disabled={updating}
              className="w-full mt-3 bg-purple-700 hover:bg-purple-800 disabled:bg-gray-400 text-white px-5 py-3 rounded-xl font-semibold transition"
            >
              {updating
                ? "Updating..."
                : `Move to ${nextStatus} →`}
            </button>
          ) : (
            <div className="mt-3 px-4 py-3 rounded-xl bg-green-100 text-green-700 text-sm font-semibold text-center">
              ✓ Order Delivered
              <br />
              Status Locked
            </div>
          )}

        </div>

      </div>

      {/* =========================
          ORDER PROGRESS
      ========================= */}

      <div className="bg-white rounded-2xl border shadow-sm p-6">

        <h2 className="text-xl font-bold text-gray-800 mb-6">
          Order Progress
        </h2>

        <div className="grid grid-cols-4 gap-3">

          {STATUS_FLOW.map(
            (step, index) => {

              const completed =
                index <= currentIndex;

              const active =
                index === currentIndex;

              return (
                <div key={step}>

                  <div
                    className={`h-2 rounded-full ${
                      completed
                        ? "bg-purple-700"
                        : "bg-gray-200"
                    }`}
                  />

                  <p
                    className={`text-sm mt-2 font-medium ${
                      completed
                        ? "text-purple-700"
                        : "text-gray-400"
                    }`}
                  >
                    {step}
                  </p>

                  {active && (
                    <p className="text-xs text-purple-500 mt-1">
                      Current Status
                    </p>
                  )}

                </div>
              );
            }
          )}

        </div>

      </div>

      {/* =========================
          CUSTOMER + SHIPPING
      ========================= */}

      <div className="grid lg:grid-cols-2 gap-6">

        {/* CUSTOMER */}

        <div className="bg-white rounded-2xl border shadow-sm p-6">

          <h2 className="text-xl font-bold text-gray-800 mb-6">
            👤 Customer Information
          </h2>

          <div className="space-y-4">

            <div>
              <p className="text-sm text-gray-500">
                Name
              </p>

              <p className="font-semibold text-gray-800">
                {order.customer_name || "-"}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Email
              </p>

              <p className="font-semibold text-gray-800 break-all">
                {order.customer_email || "-"}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Phone
              </p>

              <p className="font-semibold text-gray-800">
                {order.customer_phone || "-"}
              </p>
            </div>

          </div>

        </div>

        {/* SHIPPING */}

        <div className="bg-white rounded-2xl border shadow-sm p-6">

          <h2 className="text-xl font-bold text-gray-800 mb-6">
            📍 Shipping Address
          </h2>

          <div className="space-y-2 text-gray-700">

            <p>
              {order.address || "-"}
            </p>

            <p>
              {order.city || "-"},{" "}
              {order.state || "-"}
            </p>

            <p>
              Pincode:{" "}
              <span className="font-semibold">
                {order.pincode || "-"}
              </span>
            </p>

          </div>

        </div>

      </div>

      {/* =========================
          PRODUCTS
      ========================= */}

      <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">

        <div className="p-6 border-b">

          <h2 className="text-xl font-bold text-gray-800">
            🛍️ Ordered Products
          </h2>

        </div>

        <div className="divide-y">

          {items.length > 0 ? (

            items.map((item, index) => {

              const price =
                typeof item.price === "string"
                  ? Number(
                      item.price.replace(
                        /[₹,]/g,
                        ""
                      )
                    )
                  : Number(item.price || 0);

              const quantity =
                item.quantity || 1;

              const itemTotal =
                price * quantity;

              return (
                <div
                  key={item.id || index}
                  className="p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
                >

                  <div className="flex items-center gap-4">

                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-20 rounded-xl object-cover border"
                      />
                    ) : (
                      <div className="w-20 h-20 rounded-xl bg-gray-100 flex items-center justify-center text-2xl">
                        📦
                      </div>
                    )}

                    <div>

                      <h3 className="font-bold text-gray-800">
                        {item.name}
                      </h3>

                      <p className="text-sm text-gray-500 mt-1">
                        Quantity: {quantity}
                      </p>

                      <p className="text-sm text-gray-500">
                        ₹
                        {price.toLocaleString(
                          "en-IN"
                        )}{" "}
                        each
                      </p>

                    </div>

                  </div>

                  <div className="text-right">

                    <p className="text-lg font-bold text-purple-700">
                      ₹
                      {itemTotal.toLocaleString(
                        "en-IN"
                      )}
                    </p>

                  </div>

                </div>
              );
            })

          ) : (

            <div className="p-8 text-center text-gray-500">
              No product information available.
            </div>

          )}

        </div>

      </div>

      {/* =========================
          PAYMENT + TOTAL
      ========================= */}

      <div className="grid lg:grid-cols-2 gap-6">

        {/* PAYMENT */}

        <div className="bg-white rounded-2xl border shadow-sm p-6">

          <h2 className="text-xl font-bold text-gray-800 mb-6">
            💳 Payment Information
          </h2>

          <div className="space-y-5">

            <div className="flex justify-between gap-5">
              <span className="text-gray-500">
                Payment Method
              </span>

              <span className="font-semibold">
                {order.payment_method || "-"}
              </span>
            </div>

            <div className="flex justify-between gap-5">
              <span className="text-gray-500">
                Payment Status
              </span>

              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  order.payment_status === "Paid"
                    ? "bg-green-100 text-green-700"
                    : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {order.payment_status ||
                  (order.payment_method === "COD"
                    ? "Pending"
                    : "Paid")}
              </span>
            </div>

            {order.razorpay_order_id && (
              <div>

                <p className="text-sm text-gray-500">
                  Razorpay Order ID
                </p>

                <p className="font-mono text-sm break-all mt-1">
                  {order.razorpay_order_id}
                </p>

              </div>
            )}

            {order.razorpay_payment_id && (
              <div>

                <p className="text-sm text-gray-500">
                  Razorpay Payment ID
                </p>

                <p className="font-mono text-sm break-all mt-1">
                  {order.razorpay_payment_id}
                </p>

              </div>
            )}

          </div>

        </div>

        {/* TOTAL */}

        <div className="bg-purple-50 rounded-2xl border border-purple-100 p-6">

          <h2 className="text-xl font-bold text-gray-800 mb-6">
            💰 Order Summary
          </h2>

          <div className="space-y-4">

            <div className="flex justify-between">
              <span className="text-gray-600">
                Products
              </span>

              <span className="font-semibold">
                ₹
                {subtotal.toLocaleString(
                  "en-IN"
                )}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-600">
                Shipping
              </span>

              <span className="font-semibold">
                -
              </span>
            </div>

            <hr />

            <div className="flex justify-between text-2xl font-bold text-purple-700">

              <span>Total</span>

              <span>
                ₹
                {Number(
                  order.total || 0
                ).toLocaleString(
                  "en-IN"
                )}
              </span>

            </div>

          </div>

        </div>

      </div>

      {/* =========================
          ORDER INFORMATION
      ========================= */}

      <div className="bg-white rounded-2xl border shadow-sm p-6">

        <h2 className="text-xl font-bold text-gray-800 mb-5">
          📋 Order Information
        </h2>

        <div className="grid md:grid-cols-2 gap-5">

          <div>

            <p className="text-sm text-gray-500">
              Order ID
            </p>

            <p className="font-mono text-sm mt-1 break-all">
              {order.id}
            </p>

          </div>

          <div>

            <p className="text-sm text-gray-500">
              Order Date
            </p>

            <p className="font-semibold mt-1">
              {order.created_at
                ? new Date(
                    order.created_at
                  ).toLocaleString(
                    "en-IN"
                  )
                : "-"}
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}