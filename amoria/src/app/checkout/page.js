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

  const subtotal = cartItems.reduce(
    (sum, item) =>
      sum +
      Number(item.price.replace(/[₹,]/g, "")) *
        item.quantity,
    0
  );

  const shipping = subtotal >= 1000 ? 0 : 99;

  const finalTotal =
    subtotal + shipping - discount;

  const applyCoupon = () => {
    const code = coupon.trim().toUpperCase();

    if (code === "SAVE10") {
      const discountAmount = Math.round(
        subtotal * 0.1
      );

      setDiscount(discountAmount);
      setCouponMessage("✅ SAVE10 Applied");
    }

    else if (code === "WELCOME100") {
      setDiscount(100);
      setCouponMessage("✅ WELCOME100 Applied");
    }

    else {
      setDiscount(0);
      setCouponMessage("❌ Invalid Coupon");
    }
  };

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

      <div className="max-w-7xl mx-auto px-6 py-10">

        <h1 className="text-4xl font-bold text-purple-700 mb-10">
          Checkout
        </h1>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Shipping Form */}

          <div className="bg-white shadow-xl rounded-3xl p-8">

            <h2 className="text-2xl font-bold mb-6">
              Shipping Address
            </h2>

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >

              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={form.name}
                onChange={handleChange}
                className="w-full border rounded-xl px-4 py-3"
                required
              />

              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={form.phone}
                onChange={handleChange}
                className="w-full border rounded-xl px-4 py-3"
                required
              />

              <textarea
                name="address"
                placeholder="Full Address"
                value={form.address}
                onChange={handleChange}
                rows={4}
                className="w-full border rounded-xl px-4 py-3"
                required
              />

              <input
                type="text"
                name="city"
                placeholder="City"
                value={form.city}
                onChange={handleChange}
                className="w-full border rounded-xl px-4 py-3"
                required
              />

              <input
                type="text"
                name="state"
                placeholder="State"
                value={form.state}
                onChange={handleChange}
                className="w-full border rounded-xl px-4 py-3"
                required
              />

              <input
                type="text"
                name="pincode"
                placeholder="Pincode"
                value={form.pincode}
                onChange={handleChange}
                className="w-full border rounded-xl px-4 py-3"
                required
              />

              <button
                type="submit"
                className="w-full bg-purple-700 hover:bg-purple-800 text-white py-4 rounded-xl font-semibold transition"
              >
                Continue to Payment →
              </button>

            </form>

          </div>

          {/* Order Summary */}

          <div className="bg-white shadow-xl rounded-3xl p-8">

            <h2 className="text-2xl font-bold mb-6">
              Order Summary
            </h2>
                        {cartItems.length === 0 ? (

              <p className="text-gray-500">
                Your cart is empty.
              </p>

            ) : (

              <>

                {/* Coupon */}

                <div className="mb-6">

                  <h3 className="font-semibold mb-3">
                    Coupon Code
                  </h3>

                  <div className="flex gap-3">

                    <input
                      type="text"
                      placeholder="Enter Coupon"
                      value={coupon}
                      onChange={(e) =>
                        setCoupon(e.target.value)
                      }
                      className="flex-1 border rounded-xl px-4 py-3"
                    />

                    <button
                      type="button"
                      onClick={applyCoupon}
                      className="bg-purple-700 text-white px-6 rounded-xl hover:bg-purple-800 transition"
                    >
                      Apply
                    </button>

                  </div>

                  {couponMessage && (

                    <p
                      className={`mt-3 font-medium ${
                        couponMessage.includes("Invalid")
                          ? "text-red-500"
                          : "text-green-600"
                      }`}
                    >
                      {couponMessage}
                    </p>

                  )}

                </div>

                {/* Products */}

                <div className="space-y-4">

                  {cartItems.map((item) => (

                    <div
                      key={item.id}
                      className="flex justify-between items-center border-b pb-4"
                    >

                      <div>

                        <h3 className="font-semibold">
                          {item.name}
                        </h3>

                        <p className="text-sm text-gray-500">
                          Qty : {item.quantity}
                        </p>

                      </div>

                      <span className="font-semibold text-purple-700">
                        ₹
                        {Number(
                          item.price.replace(/[₹,]/g, "")
                        ) * item.quantity}
                      </span>

                    </div>

                  ))}

                </div>

                <hr className="my-6" />

                {/* Price Details */}

                <div className="space-y-4">

                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>₹{subtotal}</span>
                  </div>

                  <div className="flex justify-between">
                    <span>Discount</span>

                    <span className="text-green-600">
                      -₹{discount}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span>Shipping</span>

                    <span>
                      {shipping === 0
                        ? "FREE"
                        : `₹${shipping}`}
                    </span>
                  </div>

                  <hr />

                  <div className="flex justify-between text-2xl font-bold text-purple-700">

                    <span>Total</span>

                    <span>
                      ₹{finalTotal}
                    </span>

                  </div>

                </div>

              </>

            )}

          </div>

        </div>

      </div>

    </ProtectedRoute>
  );
}