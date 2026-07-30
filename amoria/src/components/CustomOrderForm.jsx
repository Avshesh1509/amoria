"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import ImageUpload from "@/components/ImageUpload";
import { useCustomOrders } from "@/context/CustomOrderContext";

export default function CustomOrderForm() {
  const { addOrder } = useCustomOrders();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    product: "",
    size: "",
    budget: "",
    quantity: "1",
    color: "",
    finish: "",
    deliveryDate: "",
    description: "",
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
      images: newImages,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    addOrder({
      ...formData,

      orderNumber:
        "AMR-" +
        Math.random()
          .toString(36)
          .substring(2, 8)
          .toUpperCase(),

      images: formData.images.filter((img) => img !== ""),
    });

    toast.success("Custom Order Submitted Successfully 🎉");

    setFormData({
      name: "",
      email: "",
      phone: "",
      product: "",
      size: "",
      budget: "",
      quantity: "1",
      color: "",
      finish: "",
      deliveryDate: "",
      description: "",
      images: ["", "", "", ""],
    });
  };

  const inputClass =
    "w-full border border-gray-200 bg-gray-50/70 rounded-xl px-4 py-3.5 text-sm sm:text-base text-gray-800 placeholder:text-gray-400 outline-none transition-all duration-200 focus:bg-white focus:border-purple-500 focus:ring-4 focus:ring-purple-100";

  const labelClass =
    "block text-sm font-semibold text-gray-700 mb-2";

  return (
    <section className="relative min-h-screen bg-[#faf7f5] py-8 sm:py-12 lg:py-20 overflow-hidden">

      {/* Background Decorations */}

      <div className="absolute -top-24 -left-24 w-72 h-72 bg-purple-200/30 rounded-full blur-3xl pointer-events-none" />

      <div className="absolute top-1/2 -right-24 w-72 h-72 bg-pink-200/30 rounded-full blur-3xl pointer-events-none" />

      {/* Main Container */}

      <div className="relative z-10 max-w-6xl mx-auto px-3 sm:px-6">

        {/* Main Card */}

        <div className="bg-white rounded-2xl sm:rounded-3xl lg:rounded-[40px] shadow-[0_15px_60px_rgba(0,0,0,0.08)] border border-white overflow-hidden">

          {/* Header */}

          <div className="bg-gradient-to-r from-purple-700 to-pink-500 px-5 sm:px-8 lg:px-12 py-8 sm:py-10 lg:py-14 text-white text-center">

            <span className="inline-block bg-white/15 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold">
              ✨ Custom Handmade Creation
            </span>

            <h1 className="mt-4 sm:mt-5 text-2xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
              Create Your Custom
              <br className="sm:hidden" /> Resin Art
            </h1>

            <p className="mt-3 sm:mt-4 max-w-2xl mx-auto text-sm sm:text-base lg:text-lg text-white/90 leading-6 sm:leading-7">
              Tell us your idea and we'll create something beautiful,
              handcrafted especially for you.
            </p>

          </div>

          {/* Form Area */}

          <div className="p-4 sm:p-7 lg:p-12">

            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6"
            >

              {/* ================= PERSONAL DETAILS ================= */}

              <div className="md:col-span-2">

                <div className="flex items-center gap-3 mb-5">

                  <div className="w-9 h-9 rounded-xl bg-purple-100 flex items-center justify-center">
                    👤
                  </div>

                  <div>
                    <h2 className="font-bold text-lg sm:text-xl text-gray-900">
                      Personal Details
                    </h2>

                    <p className="text-xs sm:text-sm text-gray-500">
                      Tell us how we can contact you.
                    </p>
                  </div>

                </div>

              </div>

              {/* Full Name */}

              <div>
                <label className={labelClass}>
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className={inputClass}
                />
              </div>

              {/* Email */}

              <div>
                <label className={labelClass}>
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className={inputClass}
                />
              </div>

              {/* Phone */}

              <div>
                <label className={labelClass}>
                  Phone Number
                </label>

                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className={inputClass}
                />
              </div>

              {/* Product */}

              <div>
                <label className={labelClass}>
                  Product Type
                </label>

                <select
                  name="product"
                  value={formData.product}
                  onChange={handleChange}
                  required
                  className={inputClass}
                >
                  <option value="">Select Product</option>
                  <option>Resin Clock</option>
                  <option>Resin Tray</option>
                  <option>Photo Frame</option>
                  <option>Serving Tray</option>
                  <option>Keychain</option>
                  <option>Coasters</option>
                  <option>Wall Art</option>
                  <option>Phone Cover</option>
                  <option>Name Plate</option>
                  <option>Wedding Gift</option>
                  <option>Other</option>
                </select>
              </div>

              {/* ================= PRODUCT DETAILS ================= */}

              <div className="md:col-span-2 mt-3 sm:mt-5">

                <div className="flex items-center gap-3 mb-5">

                  <div className="w-9 h-9 rounded-xl bg-pink-100 flex items-center justify-center">
                    🎨
                  </div>

                  <div>
                    <h2 className="font-bold text-lg sm:text-xl text-gray-900">
                      Product Details
                    </h2>

                    <p className="text-xs sm:text-sm text-gray-500">
                      Customize your resin artwork.
                    </p>
                  </div>

                </div>

              </div>

              {/* Size */}

              <div>
                <label className={labelClass}>
                  Preferred Size
                </label>

                <input
                  type="text"
                  name="size"
                  placeholder="Example: 10 inch, A4"
                  value={formData.size}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              {/* Budget */}

              <div>
                <label className={labelClass}>
                  Budget (₹)
                </label>

                <input
                  type="number"
                  name="budget"
                  min="0"
                  placeholder="Enter your budget"
                  value={formData.budget}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              {/* Quantity */}

              <div>
                <label className={labelClass}>
                  Quantity
                </label>

                <input
                  type="number"
                  name="quantity"
                  min="1"
                  value={formData.quantity}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              {/* Color */}

              <div>
                <label className={labelClass}>
                  Preferred Color
                </label>

                <input
                  type="text"
                  name="color"
                  placeholder="Blue, Gold, White..."
                  value={formData.color}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              {/* Finish */}

              <div>
                <label className={labelClass}>
                  Resin Finish
                </label>

                <select
                  name="finish"
                  value={formData.finish}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">Choose Finish</option>
                  <option>Glossy</option>
                  <option>Matte</option>
                  <option>Crystal Clear</option>
                </select>
              </div>

              {/* Delivery Date */}

              <div>
                <label className={labelClass}>
                  Expected Delivery Date
                </label>

                <input
                  type="date"
                  name="deliveryDate"
                  value={formData.deliveryDate}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              {/* ================= DESCRIPTION ================= */}

              <div className="md:col-span-2 mt-3">

                <label className={labelClass}>
                  Describe Your Design
                </label>

                <textarea
                  name="description"
                  rows={5}
                  placeholder="Tell us about colors, flowers, names, dates, photos or any special design..."
                  value={formData.description}
                  onChange={handleChange}
                  className={`${inputClass} resize-none`}
                />

              </div>

              {/* ================= IMAGES ================= */}

              <div className="md:col-span-2 mt-3">

                <div className="mb-5">

                  <h2 className="font-bold text-lg sm:text-xl text-gray-900">
                    📸 Reference Images
                  </h2>

                  <p className="text-xs sm:text-sm text-gray-500 mt-1">
                    Upload images that help us understand your idea.
                  </p>

                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5">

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

              {/* ================= TIPS ================= */}

              <div className="md:col-span-2 mt-3">

                <div className="bg-purple-50 border border-purple-100 rounded-2xl p-4 sm:p-6">

                  <h3 className="text-base sm:text-xl font-bold text-purple-700 mb-3">
                    💡 Tips for a Better Custom Order
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 text-xs sm:text-sm text-gray-600">

                    <p>✅ Upload clear reference images.</p>

                    <p>✅ Mention exact colors you want.</p>

                    <p>✅ Include dimensions if possible.</p>

                    <p>
                      ✅ Mention names, dates or text for personalization.
                    </p>

                  </div>

                </div>

              </div>

              {/* ================= SUBMIT ================= */}

              <div className="md:col-span-2 mt-3">

                <button
                  type="submit"
                  className="group w-full flex items-center justify-center gap-3 bg-gradient-to-r from-purple-700 to-pink-600 hover:from-purple-800 hover:to-pink-700 text-white py-3.5 sm:py-4 rounded-xl sm:rounded-2xl text-sm sm:text-lg font-bold shadow-lg hover:shadow-xl active:scale-[0.98] transition-all duration-300"
                >
                  Submit Custom Order

                  <span className="group-hover:translate-x-1 transition-transform">
                    🚀
                  </span>

                </button>

                <p className="text-center text-xs text-gray-400 mt-3">
                  We'll review your request and contact you soon.
                </p>

              </div>

            </form>

          </div>

        </div>

      </div>

    </section>
  );
}