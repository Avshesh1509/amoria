"use client";

import Link from "next/link";
import { useProducts } from "@/context/ProductContext";

export default function AdminProductsPage() {
  const { products, deleteProduct } = useProducts();

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold text-gray-800">
            Products
          </h1>

          <p className="text-gray-500 mt-2">
            Manage all products
          </p>
        </div>

        <Link href="/admin/products/add">
          <button className="bg-purple-700 text-white px-6 py-3 rounded-xl hover:bg-purple-800 transition">
            + Add Product
          </button>
        </Link>
      </div>

      {/* Table */}

      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <table className="w-full">

          <thead className="bg-purple-700 text-white">
            <tr>
              <th className="text-left px-6 py-4">Product</th>
              <th className="text-left px-6 py-4">Category</th>
              <th className="text-left px-6 py-4">Price</th>
              <th className="text-left px-6 py-4">Badge</th>
              <th className="text-center px-6 py-4">Actions</th>
            </tr>
          </thead>

          <tbody>

            {products.map((product) => (
              <tr
                key={product.id}
                className="border-b hover:bg-gray-50"
              >
                <td className="px-6 py-5 font-semibold">
                  {product.name}
                </td>

                <td className="px-6 py-5">
                  {product.category}
                </td>

                <td className="px-6 py-5">
                  {product.price}
                </td>

                <td className="px-6 py-5">
                  {product.badge}
                </td>

                <td className="px-6 py-5">
                  <div className="flex justify-center gap-3">

                    <Link href={`/admin/products/edit/${product.id}`}>
                      <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600">
                        Edit
                      </button>
                    </Link>

                    <button
                      onClick={() => deleteProduct(product.id)}
                      className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
                    >
                      Delete
                    </button>

                  </div>
                </td>
              </tr>
            ))}

          </tbody>

        </table>
      </div>
    </div>
  );
}