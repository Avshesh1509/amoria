"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import InvoiceButton from "@/components/InvoiceButton";

export default function OrdersPage() {
  const orders =
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("orders")) || []
      : [];

  return (
    <ProtectedRoute>
      <div className="max-w-7xl mx-auto px-6 py-10">

        <h1 className="text-4xl font-bold text-purple-700 mb-10">
          📦 My Orders
        </h1>

        {orders.length === 0 ? (
          <div className="text-center py-20">

            <h2 className="text-3xl font-bold text-gray-500">
              No Orders Yet 😔
            </h2>

            <p className="text-gray-400 mt-3">
              Start shopping to see your orders here.
            </p>

          </div>
        ) : (
          <div className="space-y-8">

            {orders
              .slice()
              .reverse()
              .map((order) => (
                <div
                  key={order.id}
                  className="bg-white shadow-lg rounded-2xl p-8"
                >

                  <div className="flex justify-between flex-wrap gap-4 mb-6">

                    <div>
                      <h2 className="text-2xl font-bold text-purple-700">
                        Order #{order.id}
                      </h2>

                      <p className="text-gray-500 mt-1">
                        {order.date}
                      </p>
                    </div>

                    <div className="text-right">

                      <p className="font-semibold">
                        Payment:
                        <span className="text-purple-700">
                          {" "}
                          {order.paymentMethod}
                        </span>
                      </p>

                      <p className="font-semibold mt-2">
                        Status:
                        <span className="text-green-600">
                          {" "}
                          {order.status}
                        </span>
                      </p>

                    </div>

                  </div>

                  <hr />

                  <div className="mt-6">

                    <h3 className="text-xl font-bold mb-4">
                      Products
                    </h3>

                    <div className="space-y-4">

                      {order.items.map((item, index) => (
                        <div
                          key={index}
                          className="flex justify-between border rounded-xl p-4"
                        >

                          <div>

                            <h4 className="font-bold">
                              {item.name}
                            </h4>

                            <p className="text-gray-500">
                              {item.category}
                            </p>

                          </div>

                          <div className="font-bold text-purple-700">
                            {item.price}
                          </div>

                        </div>
                      ))}

                    </div>

                  </div>

                  <div className="mt-8 grid md:grid-cols-2 gap-8">

                    <div>

                      <h3 className="text-xl font-bold mb-3">
                        Shipping Address
                      </h3>

                      <p>{order.shippingAddress.name}</p>
                      <p>{order.shippingAddress.phone}</p>
                      <p>{order.shippingAddress.address}</p>
                      <p>
                        {order.shippingAddress.city},{" "}
                        {order.shippingAddress.state}
                      </p>
                      <p>{order.shippingAddress.pincode}</p>

                    </div>

                    <div className="text-right">

                      <h3 className="text-xl font-bold mb-3">
                        Total Amount
                      </h3>

                      <p className="text-3xl font-bold text-purple-700">
                        ₹{order.total}
                      </p>

                      <InvoiceButton order={order} />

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