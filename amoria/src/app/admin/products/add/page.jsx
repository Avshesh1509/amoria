"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useProducts } from "@/context/ProductContext";
import ImageUpload from "@/components/ImageUpload";

export default function AddProductPage() {
  const router = useRouter();
  const { addProduct } = useProducts();

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    badge: "",
    rating: "",
    description: "",
    image: "",
    images: ["", "", "", ""],
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const setImage = (index, url) => {
    const newImages = [...formData.images];

    newImages[index] = url;

    setFormData((prev) => ({
      ...prev,
      image: newImages[0],
      images: newImages,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    addProduct({
      id: Date.now().toString(),
      ...formData,
      image: formData.images[0],
      images: formData.images.filter((img) => img !== ""),
    });

    toast.success("Product Added Successfully 🎉");

    setFormData({
      name: "",
      category: "",
      price: "",
      badge: "",
      rating: "",
      description: "",
      image: "",
      images: ["", "", "", ""],
    });

    router.push("/admin/products");
  };

  return (
    <div className="max-w-5xl mx-auto">

      <div className="mb-10">
        <h1 className="text-4xl font-bold text-gray-800">
          Add New Product
        </h1>

        <p className="text-gray-500 mt-2">
          Fill all product details below.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl shadow-lg p-8 space-y-6"
      >

        <div>
          <label className="block font-semibold mb-2">
            Product Name
          </label>

          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Ocean Clock"
            className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-purple-500 outline-none"
            required
          />
        </div>

        <div>
          <label className="block font-semibold mb-2">
            Category
          </label>

          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-purple-500 outline-none"
            required
          >
            <option value="">Select Category</option>
            <option>Home Decor</option>
            <option>Phone Accessories</option>
            <option>Keychains</option>
            <option>Wall Art</option>
            <option>Jewellery</option>
          </select>
        </div>

        <div>
          <label className="block font-semibold mb-2">
            Price
          </label>

          <input
            type="text"
            name="price"
            value={formData.price}
            onChange={handleChange}
            placeholder="₹1499"
            className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-purple-500 outline-none"
            required
          />
        </div>

        <div>
          <label className="block font-semibold mb-4">
            Product Images
          </label>

          <div className="grid md:grid-cols-2 gap-6">

            <ImageUpload
              label="Image 1"
              image={formData.images[0]}
              setImage={(url) => setImage(0, url)}
            />

            <ImageUpload
              label="Image 2"
              image={formData.images[1]}
              setImage={(url) => setImage(1, url)}
            />

            <ImageUpload
              label="Image 3"
              image={formData.images[2]}
              setImage={(url) => setImage(2, url)}
            />

            <ImageUpload
              label="Image 4"
              image={formData.images[3]}
              setImage={(url) => setImage(3, url)}
            />

          </div>

        </div>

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

        <div>
          <label className="block font-semibold mb-2">
            Rating
          </label>

          <input
            type="number"
            name="rating"
            value={formData.rating}
            onChange={handleChange}
            placeholder="4.8"
            min="1"
            max="5"
            step="0.1"
            className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-purple-500 outline-none"
          />
        </div>


        <div>
          <label className="block font-semibold mb-2">
            Description
          </label>

          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={5}
            placeholder="Write product description..."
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
    Save Product
  </button>

  <button
    type="button"
    onClick={() => router.push("/admin/products")}
    className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-8 py-3 rounded-xl font-semibold transition"
  >
    Cancel
  </button>

</div>

</form>

</div>
);
}