"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import { useProducts } from "@/context/ProductContext";
import ImageUpload from "@/components/ImageUpload";

export default function AddProductPage() {
  const router = useRouter();
  const { addProduct } = useProducts();

  const [loading, setLoading] = useState(false);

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

  // ==========================================
  // HANDLE INPUT CHANGE
  // ==========================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ==========================================
  // SET PRODUCT IMAGE
  // ==========================================

  const setImage = (index, url) => {
    const newImages = [...formData.images];

    newImages[index] = url;

    setFormData((prev) => ({
      ...prev,
      image: newImages[0] || "",
      images: newImages,
    }));
  };

  // ==========================================
  // SUBMIT PRODUCT
  // ==========================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ------------------------------------------
    // BASIC VALIDATION
    // ------------------------------------------

    if (!formData.name.trim()) {
      toast.error("Please enter product name.");
      return;
    }

    if (!formData.category) {
      toast.error("Please select a category.");
      return;
    }

    if (!formData.price) {
      toast.error("Please enter product price.");
      return;
    }

    if (!formData.description.trim()) {
      toast.error("Please enter product description.");
      return;
    }

    // ------------------------------------------
    // PRICE
    // ------------------------------------------

    /*
      User can enter:

      ₹1499
      ₹ 1499
      ₹1,499
      1499

      Database will receive:

      1499
    */

    const cleanPrice = Number(
      String(formData.price).replace(/[₹,\s]/g, "")
    );

    if (!Number.isFinite(cleanPrice) || cleanPrice <= 0) {
      toast.error("Please enter a valid price.");
      return;
    }

    // ------------------------------------------
    // RATING
    // ------------------------------------------

    const ratingValue = formData.rating
      ? Number(formData.rating)
      : 0;

    if (
      !Number.isFinite(ratingValue) ||
      ratingValue < 0 ||
      ratingValue > 5
    ) {
      toast.error("Rating must be between 0 and 5.");
      return;
    }

    // ------------------------------------------
    // IMAGES
    // ------------------------------------------

    const validImages = formData.images.filter(
      (img) => img && img.trim() !== ""
    );

    if (validImages.length === 0) {
      toast.error("Please upload at least one product image.");
      return;
    }

    // ------------------------------------------
    // SLUG
    // ------------------------------------------

    const slug =
      formData.name
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-");

    // ------------------------------------------
    // PRODUCT OBJECT
    // ------------------------------------------

    const product = {
      name: formData.name.trim(),

      slug,

      description: formData.description.trim(),

      category: formData.category,

      // IMPORTANT:
      // Supabase numeric column gets a NUMBER.
      price: cleanPrice,

      // First image
      image: validImages[0],

      // All uploaded images
      images: validImages,

      badge: formData.badge || null,

      stock: 10,

      featured: false,

      rating: ratingValue,
    };

    // ------------------------------------------
    // SAVE PRODUCT
    // ------------------------------------------

    setLoading(true);

    try {
      /*
        IMPORTANT:

        We are NOT using supabase.insert() here.

        ProductContext.addProduct() handles
        Supabase insertion.

        It also removes any frontend ID so
        Supabase can generate UUID automatically.
      */

      const success = await addProduct(product);

      if (!success) {
        toast.error("Failed to add product.");
        return;
      }

      toast.success("Product Added Successfully 🎉");

      // ----------------------------------------
      // RESET FORM
      // ----------------------------------------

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

      // ----------------------------------------
      // REDIRECT
      // ----------------------------------------

      router.push("/admin/products");

    } catch (error) {
      console.error("ADD PRODUCT ERROR:", error);

      toast.error(
        error?.message || "Something went wrong while adding product."
      );

    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // UI
  // ==========================================

  return (
    <div className="max-w-5xl mx-auto">

      {/* ======================================
          HEADER
      ====================================== */}

      <div className="mb-10">

        <h1 className="text-4xl font-bold text-gray-800">
          Add New Product
        </h1>

        <p className="text-gray-500 mt-2">
          Fill all product details below.
        </p>

      </div>

      {/* ======================================
          FORM
      ====================================== */}

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl shadow-lg p-8 space-y-6"
      >

        {/* ====================================
            PRODUCT NAME
        ==================================== */}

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

        {/* ====================================
            CATEGORY
        ==================================== */}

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

            <option value="">
              Select Category
            </option>

            <option value="Home Decor">
              Home Decor
            </option>

            <option value="Phone Accessories">
              Phone Accessories
            </option>

            <option value="Keychains">
              Keychains
            </option>

            <option value="Wall Art">
              Wall Art
            </option>

            <option value="Jewellery">
              Jewellery
            </option>

          </select>

        </div>

        {/* ====================================
            PRICE
        ==================================== */}

        <div>

          <label className="block font-semibold mb-2">
            Price
          </label>

          <div className="relative">

            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-semibold">
              ₹
            </span>

            <input
              type="text"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="1499"
              inputMode="numeric"
              className="w-full border rounded-xl px-4 py-3 pl-9 focus:ring-2 focus:ring-purple-500 outline-none"
              required
            />

          </div>

          <p className="text-xs text-gray-500 mt-2">
            Example: 1499
          </p>

        </div>

        {/* ====================================
            PRODUCT IMAGES
        ==================================== */}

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

        {/* ====================================
            BADGE
        ==================================== */}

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

            <option value="">
              Select Badge
            </option>

            <option value="Best Seller">
              Best Seller
            </option>

            <option value="New Arrival">
              New Arrival
            </option>

            <option value="Trending">
              Trending
            </option>

          </select>

        </div>

        {/* ====================================
            RATING
        ==================================== */}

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
            min="0"
            max="5"
            step="0.1"
            className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-purple-500 outline-none"
          />

          <p className="text-xs text-gray-500 mt-2">
            Rating should be between 0 and 5.
          </p>

        </div>

        {/* ====================================
            DESCRIPTION
        ==================================== */}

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
            className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-purple-500 outline-none resize-none"
            required
          />

        </div>

        {/* ====================================
            BUTTONS
        ==================================== */}

        <div className="flex gap-4 pt-4">

          <button
            type="submit"
            disabled={loading}
            className="bg-purple-700 hover:bg-purple-800 disabled:opacity-60 disabled:cursor-not-allowed text-white px-8 py-3 rounded-xl font-semibold transition duration-300"
          >

            {loading ? (
              <span className="flex items-center gap-3">

                <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />

                Saving...

              </span>
            ) : (
              "Save Product"
            )}

          </button>

          <button
            type="button"
            disabled={loading}
            onClick={() => router.push("/admin/products")}
            className="bg-gray-200 hover:bg-gray-300 disabled:opacity-60 text-gray-700 px-8 py-3 rounded-xl font-semibold transition duration-300"
          >
            Cancel
          </button>

        </div>

      </form>

    </div>
  );
}