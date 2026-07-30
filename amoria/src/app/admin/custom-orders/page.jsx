"use client";

import { useCustomOrders } from "@/context/CustomOrderContext";

export default function AdminCustomOrdersPage() {
  const {
    orders,
    deleteOrder,
    updateStatus,
  } = useCustomOrders();

  return (
    <div className="max-w-7xl mx-auto p-8">

      <div className="flex justify-between items-center mb-8">

        <h1 className="text-4xl font-bold">
          Custom Orders
        </h1>

        <div className="bg-purple-100 text-purple-700 px-5 py-2 rounded-full font-semibold">
          {orders.length} Orders
        </div>

      </div>

      {orders.length === 0 ? (
        <div className="bg-white rounded-2xl shadow p-10 text-center text-gray-500">
          No Custom Orders Yet
        </div>
      ) : (

        <div className="overflow-x-auto bg-white rounded-2xl shadow">

          <table className="w-full">

            <thead className="bg-purple-700 text-white">

              <tr>

                <th className="p-4">Customer</th>
                <th>Product</th>
                <th>Budget</th>
                <th>Status</th>
                <th>Date</th>
                <th>Action</th>

              </tr>

            </thead>

            <tbody>

              {orders.map((order) => (

                <tr
                  key={order.id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="p-4">

                    <div className="font-semibold">
                      {order.name}
                    </div>

                    <div className="text-sm text-gray-500">
                      {order.phone}
                    </div>

                  </td>

                  <td>{order.product}</td>

                  <td>{order.budget}</td>

                  <td>

                    <select
                      value={order.status}
                      onChange={(e) =>
                        updateStatus(
                          order.id,
                          e.target.value
                        )
                      }
                      className="border rounded-lg px-3 py-2"
                    >

                      <option>Pending</option>

                      <option>Accepted</option>

                      <option>Completed</option>

                    </select>

                  </td>

                  <td>{order.date}</td>

                  <td>

                    <button
                      onClick={() =>
                        deleteOrder(order.id)
                      }
                      className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      )}

    </div>
  );
}