"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import InvoiceButton from "@/components/InvoiceButton";
import { useOrders } from "@/context/OrderContext";

export default function OrdersPage() {
  const { orders, loading } = useOrders();

  if (loading) {
    return (
      <ProtectedRoute>
        <div className="flex justify-center items-center min-h-[70vh]">
          <div className="w-14 h-14 border-4 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Heading */}

        <div className="mb-10">

          <h1 className="text-4xl font-bold text-purple-700">
            📦 My Orders
          </h1>

          <p className="text-gray-500 mt-2">
            View all your recent orders
          </p>

        </div>

        {orders.length === 0 ? (

          <div className="bg-white rounded-2xl shadow-lg py-20 text-center">

            <h2 className="text-3xl font-bold text-gray-600">
              No Orders Yet
            </h2>

            <p className="text-gray-400 mt-3">
              Your placed orders will appear here.
            </p>

          </div>

        ) : (

          <div className="space-y-8">

            {orders.map((order) => (
                            <div
                key={order.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden"
              >

                {/* Order Header */}

                <div className="bg-purple-700 text-white px-8 py-6 flex flex-col md:flex-row justify-between gap-5">

                  <div>

                    <h2 className="text-2xl font-bold">
                      Order #{String(order.id).slice(0, 8)}
                    </h2>

                    <p className="mt-2 text-purple-100">

                      {order.created_at
                        ? new Date(
                            order.created_at
                          ).toLocaleString("en-IN")
                        : "-"}

                    </p>

                  </div>

                  <div className="text-left md:text-right space-y-2">

                    <p>

                      <span className="font-semibold">
                        Payment :
                      </span>{" "}

                      {order.payment_method}

                    </p>

                    <span
                      className={`inline-block px-4 py-2 rounded-full text-sm font-semibold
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

                  </div>

                </div>

                {/* Products */}

                <div className="p-8">

                  <h3 className="text-xl font-bold mb-5">
                    Products
                  </h3>

                  <div className="space-y-4">

                    {(order.items || []).map(
                      (item, index) => (

                        <div
                          key={index}
                          className="border rounded-xl p-5 flex justify-between items-center"
                        >

                          <div>

                            <h4 className="font-bold text-lg">
                              {item.name}
                            </h4>

                            <p className="text-gray-500">
                              {item.category}
                            </p>

                            <p className="text-gray-500 mt-1">
                              Qty : {item.quantity || 1}
                            </p>

                          </div>

                          <div className="text-right">

                            <p className="text-purple-700 text-xl font-bold">
                              {item.price}
                            </p>

                          </div>

                        </div>

                      )
                    )}

                  </div>
                                    {/* Shipping + Total */}

                  <div className="grid md:grid-cols-2 gap-8 mt-8">

                    <div>

                      <h3 className="text-xl font-bold mb-4">
                        Shipping Address
                      </h3>

                      <div className="space-y-2 text-gray-700">

                        <p>
                          <strong>Name :</strong>{" "}
                          {order.customer_name}
                        </p>

                        <p>
                          <strong>Email :</strong>{" "}
                          {order.customer_email}
                        </p>

                        <p>
                          <strong>Phone :</strong>{" "}
                          {order.customer_phone}
                        </p>

                        <p>
                          <strong>Address :</strong>{" "}
                          {order.address}
                        </p>

                        <p>
                          {order.city}, {order.state}
                        </p>

                        <p>
                          {order.pincode}
                        </p>

                      </div>

                    </div>

                    <div className="text-right">

                      <h3 className="text-xl font-bold mb-4">
                        Total Amount
                      </h3>

                      <p className="text-4xl font-bold text-purple-700">
                        Rs.{" "}
                        {Number(order.total).toLocaleString("en-IN")}
                      </p>

                      <InvoiceButton order={order} />

                    </div>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </ProtectedRoute>

  );

}