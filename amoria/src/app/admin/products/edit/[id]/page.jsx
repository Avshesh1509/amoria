"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import toast from "react-hot-toast";

import { useProducts } from "@/context/ProductContext";
import ImageUpload from "@/components/ImageUpload";

export default function EditProductPage() {
  const router = useRouter();
  const params = useParams();

  const { products, updateProduct } = useProducts();

  const [formData, setFormData] = useState({
    id: "",
    name: "",
    category: "",
    price: "",
    badge: "",
    rating: "",
    description: "",
    image: "",
  });

  useEffect(() => {
    if (products.length === 0) return;

    const product = products.find(
      (item) => String(item.id) === String(params.id)
    );

    if (product) {
      setFormData({
        id: product.id,
        name: product.name || "",
        category: product.category || "",
        price: product.price || "",
        badge: product.badge || "",
        rating: product.rating || "",
        description: product.description || "",
        image: product.image || "",
      });
    } else {
      toast.error("Product Not Found");
      router.push("/admin/products");
    }
  }, [products, params.id, router]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const success = await updateProduct({
      ...formData,
      price: Number(formData.price),
      rating: Number(formData.rating),
    });

    if (success) {
      toast.success("Product Updated Successfully 🎉");
      router.push("/admin/products");
    } else {
      toast.error("Failed to update product");
    }
  };

  return (
    <div className="max-w-5xl mx-auto">

      {/* Heading */}

      <div className="mb-10">

        <h1 className="text-4xl font-bold text-gray-800">
          Edit Product
        </h1>

        <p className="text-gray-500 mt-2">
          Update product details below.
        </p>

      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl shadow-lg p-8 space-y-6"
      >
                {/* Product Name */}

        <div>

          <label className="block font-semibold mb-2">
            Product Name
          </label>

          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-purple-500 outline-none"
            required
          />

        </div>

        {/* Category */}

        <div>

          <label className="block font-semibold mb-2">
            Category
          </label>

          <input
            type="text"
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-purple-500 outline-none"
            required
          />

        </div>

        {/* Price */}

        <div>

          <label className="block font-semibold mb-2">
            Price
          </label>

          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-purple-500 outline-none"
            required
          />

        </div>

        {/* Product Image */}

        <div>

          <label className="block font-semibold mb-4">
            Product Image
          </label>

          <ImageUpload
            label="Upload Product Image"
            image={formData.image}
            setImage={(url) =>
              setFormData((prev) => ({
                ...prev,
                image: url,
              }))
            }
          />

        </div>

        {/* Badge */}

        <div>

          <label className="block font-semibold mb-2">
            Badge
          </label>

          <select
            name="badge"
            value={formData.badge}
            onChange={handleChange}
            className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-purple-500 outline-none"
          >
            <option value="">Select Badge</option>
            <option>Best Seller</option>
            <option>New Arrival</option>
            <option>Trending</option>
          </select>

        </div>

        {/* Rating */}

        <div>

          <label className="block font-semibold mb-2">
            Rating
          </label>

          <input
            type="number"
            name="rating"
            value={formData.rating}
            onChange={handleChange}
            min="1"
            max="5"
            step="0.1"
            className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-purple-500 outline-none"
          />

        </div>
                {/* Description */}

        <div>

          <label className="block font-semibold mb-2">
            Description
          </label>

          <textarea
            name="description"
            rows={5}
            value={formData.description}
            onChange={handleChange}
            className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-purple-500 outline-none"
            required
          />

        </div>

        {/* Buttons */}

        <div className="flex gap-4 pt-4">

          <button
            type="submit"
            className="bg-purple-700 hover:bg-purple-800 text-white px-8 py-3 rounded-xl font-semibold transition"
          >
            Save Changes
          </button>

          <button
            type="button"
            onClick={() => router.push("/admin/products")}
            className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-8 py-3 rounded-xl font-semibold transition"
          >
            Cancel
          </button>

        </div>

      </form>

    </div>
  );
}