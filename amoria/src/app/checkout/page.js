"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useCart } from "@/context/CartContext";

export default function CheckoutPage() {
  const router = useRouter();
  const { cartItems } = useCart();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponMessage, setCouponMessage] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // =========================
  // SUBTOTAL
  // =========================

  const subtotal = cartItems.reduce((sum, item) => {
    const price =
      typeof item.price === "string"
        ? Number(item.price.replace(/[₹,]/g, ""))
        : Number(item.price);

    return sum + price * (item.quantity || 1);
  }, 0);

  // =========================
  // SHIPPING
  // =========================

  const shipping = subtotal >= 1000 ? 0 : 99;

  // =========================
  // FINAL TOTAL
  // =========================

  const finalTotal = subtotal + shipping - discount;

  // =========================
  // COUPON
  // =========================

  const applyCoupon = () => {
    const code = coupon.trim().toUpperCase();

    if (code === "SAVE10") {
      const discountAmount = Math.round(subtotal * 0.1);

      setDiscount(discountAmount);
      setCouponMessage("✅ SAVE10 Applied");
    } else if (code === "WELCOME100") {
      setDiscount(100);
      setCouponMessage("✅ WELCOME100 Applied");
    } else {
      setDiscount(0);
      setCouponMessage("❌ Invalid Coupon");
    }
  };

  // =========================
  // CONTINUE TO PAYMENT
  // =========================

  const handleSubmit = (e) => {
    e.preventDefault();

    localStorage.setItem(
      "shippingAddress",
      JSON.stringify(form)
    );

    router.push("/payment");
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">

          {/* =========================
              PAGE HEADER
          ========================= */}

          <div className="mb-6 sm:mb-10">
            <h1 className="text-3xl sm:text-4xl font-bold text-purple-700">
              Checkout
            </h1>

            <p className="text-gray-500 mt-2 text-sm sm:text-base">
              Complete your details to place your order.
            </p>
          </div>

          {/* =========================
              MAIN GRID
          ========================= */}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10">

            {/* =================================================
                SHIPPING ADDRESS
            ================================================= */}

            <div className="
              bg-white
              shadow-xl
              rounded-2xl
              sm:rounded-3xl
              p-5
              sm:p-8
            ">

              <h2 className="text-xl sm:text-2xl font-bold mb-5 sm:mb-6">
                Shipping Address
              </h2>

              <form
                onSubmit={handleSubmit}
                className="space-y-4 sm:space-y-5"
              >

                {/* Full Name */}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={form.name}
                    onChange={handleChange}
                    className="
                      w-full
                      border
                      border-gray-300
                      rounded-xl
                      px-4
                      py-3
                      text-sm
                      sm:text-base
                      outline-none
                      focus:ring-2
                      focus:ring-purple-500
                      focus:border-purple-500
                      transition
                    "
                    required
                  />
                </div>

                {/* Phone */}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    placeholder="Enter phone number"
                    value={form.phone}
                    onChange={handleChange}
                    inputMode="numeric"
                    className="
                      w-full
                      border
                      border-gray-300
                      rounded-xl
                      px-4
                      py-3
                      text-sm
                      sm:text-base
                      outline-none
                      focus:ring-2
                      focus:ring-purple-500
                      focus:border-purple-500
                      transition
                    "
                    required
                  />
                </div>

                {/* Address */}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Address
                  </label>

                  <textarea
                    name="address"
                    placeholder="House No., Street, Area..."
                    value={form.address}
                    onChange={handleChange}
                    rows={4}
                    className="
                      w-full
                      border
                      border-gray-300
                      rounded-xl
                      px-4
                      py-3
                      text-sm
                      sm:text-base
                      outline-none
                      focus:ring-2
                      focus:ring-purple-500
                      focus:border-purple-500
                      transition
                      resize-none
                    "
                    required
                  />
                </div>

                {/* City + State */}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      City
                    </label>

                    <input
                      type="text"
                      name="city"
                      placeholder="City"
                      value={form.city}
                      onChange={handleChange}
                      className="
                        w-full
                        border
                        border-gray-300
                        rounded-xl
                        px-4
                        py-3
                        text-sm
                        sm:text-base
                        outline-none
                        focus:ring-2
                        focus:ring-purple-500
                        focus:border-purple-500
                        transition
                      "
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      State
                    </label>

                    <input
                      type="text"
                      name="state"
                      placeholder="State"
                      value={form.state}
                      onChange={handleChange}
                      className="
                        w-full
                        border
                        border-gray-300
                        rounded-xl
                        px-4
                        py-3
                        text-sm
                        sm:text-base
                        outline-none
                        focus:ring-2
                        focus:ring-purple-500
                        focus:border-purple-500
                        transition
                      "
                      required
                    />
                  </div>

                </div>

                {/* Pincode */}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Pincode
                  </label>

                  <input
                    type="text"
                    name="pincode"
                    placeholder="6 digit pincode"
                    value={form.pincode}
                    onChange={handleChange}
                    inputMode="numeric"
                    maxLength={6}
                    className="
                      w-full
                      border
                      border-gray-300
                      rounded-xl
                      px-4
                      py-3
                      text-sm
                      sm:text-base
                      outline-none
                      focus:ring-2
                      focus:ring-purple-500
                      focus:border-purple-500
                      transition
                    "
                    required
                  />
                </div>

                {/* Continue Button */}

                <button
                  type="submit"
                  className="
                    w-full
                    bg-purple-700
                    hover:bg-purple-800
                    active:bg-purple-900
                    text-white
                    py-3.5
                    sm:py-4
                    rounded-xl
                    font-semibold
                    text-sm
                    sm:text-base
                    transition
                    shadow-md
                    mt-2
                  "
                >
                  Continue to Payment →
                </button>

              </form>

            </div>

            {/* =================================================
                ORDER SUMMARY
            ================================================= */}

            <div className="
              bg-white
              shadow-xl
              rounded-2xl
              sm:rounded-3xl
              p-5
              sm:p-8
              h-fit
            ">

              <h2 className="text-xl sm:text-2xl font-bold mb-5 sm:mb-6">
                Order Summary
              </h2>

              {cartItems.length === 0 ? (

                <div className="text-center py-10">
                  <p className="text-gray-500">
                    Your cart is empty.
                  </p>

                  <button
                    onClick={() => router.push("/")}
                    className="
                      mt-4
                      bg-purple-700
                      text-white
                      px-6
                      py-3
                      rounded-xl
                    "
                  >
                    Continue Shopping
                  </button>
                </div>

              ) : (

                <>

                  {/* =========================
                      COUPON
                  ========================= */}

                  <div className="mb-6">

                    <h3 className="font-semibold mb-3">
                      Coupon Code
                    </h3>

                    <div className="flex gap-2 sm:gap-3">

                      <input
                        type="text"
                        placeholder="Enter Coupon"
                        value={coupon}
                        onChange={(e) =>
                          setCoupon(e.target.value)
                        }
                        className="
                          flex-1
                          min-w-0
                          border
                          border-gray-300
                          rounded-xl
                          px-3
                          sm:px-4
                          py-3
                          text-sm
                          sm:text-base
                          outline-none
                          focus:ring-2
                          focus:ring-purple-500
                        "
                      />

                      <button
                        type="button"
                        onClick={applyCoupon}
                        className="
                          bg-purple-700
                          text-white
                          px-4
                          sm:px-6
                          rounded-xl
                          hover:bg-purple-800
                          transition
                          font-medium
                          text-sm
                          sm:text-base
                        "
                      >
                        Apply
                      </button>

                    </div>

                    {couponMessage && (
                      <p
                        className={`mt-3 text-sm font-medium ${
                          couponMessage.includes("Invalid")
                            ? "text-red-500"
                            : "text-green-600"
                        }`}
                      >
                        {couponMessage}
                      </p>
                    )}

                  </div>

                  {/* =========================
                      PRODUCTS
                  ========================= */}

                  <div className="space-y-4">

                    {cartItems.map((item) => {

                      const price =
                        typeof item.price === "string"
                          ? Number(
                              item.price.replace(
                                /[₹,]/g,
                                ""
                              )
                            )
                          : Number(item.price);

                      const itemTotal =
                        price * (item.quantity || 1);

                      return (
                        <div
                          key={item.id}
                          className="
                            flex
                            justify-between
                            items-start
                            gap-4
                            border-b
                            pb-4
                          "
                        >

                          <div className="min-w-0">

                            <h3 className="
                              font-semibold
                              text-sm
                              sm:text-base
                              text-gray-800
                              break-words
                            ">
                              {item.name}
                            </h3>

                            <p className="text-xs sm:text-sm text-gray-500 mt-1">
                              Qty : {item.quantity}
                            </p>

                          </div>

                          <span className="
                            font-semibold
                            text-purple-700
                            text-sm
                            sm:text-base
                            whitespace-nowrap
                          ">
                            ₹{itemTotal.toLocaleString("en-IN")}
                          </span>

                        </div>
                      );
                    })}

                  </div>

                  <hr className="my-5 sm:my-6" />

                  {/* =========================
                      PRICE DETAILS
                  ========================= */}

                  <div className="space-y-3 sm:space-y-4">

                    <div className="flex justify-between text-sm sm:text-base">
                      <span className="text-gray-600">
                        Subtotal
                      </span>

                      <span className="font-medium">
                        ₹{subtotal.toLocaleString("en-IN")}
                      </span>
                    </div>

                    <div className="flex justify-between text-sm sm:text-base">

                      <span className="text-gray-600">
                        Discount
                      </span>

                      <span className="text-green-600 font-medium">
                        -₹{discount.toLocaleString("en-IN")}
                      </span>

                    </div>

                    <div className="flex justify-between text-sm sm:text-base">

                      <span className="text-gray-600">
                        Shipping
                      </span>

                      <span className="font-medium">
                        {shipping === 0
                          ? "FREE"
                          : `₹${shipping}`}
                      </span>

                    </div>

                    <hr />

                    <div className="
                      flex
                      justify-between
                      items-center
                      text-xl
                      sm:text-2xl
                      font-bold
                      text-purple-700
                      pt-1
                    ">

                      <span>Total</span>

                      <span>
                        ₹{finalTotal.toLocaleString("en-IN")}
                      </span>

                    </div>

                  </div>

                </>

              )}

            </div>

          </div>

        </div>

      </div>
    </ProtectedRoute>
  );
}