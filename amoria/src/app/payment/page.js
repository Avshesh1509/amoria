"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/lib/supabase";
import toast from "react-hot-toast";

// =======================================
// LOAD RAZORPAY
// =======================================

const loadRazorpay = () => {
  return new Promise((resolve) => {
    if (document.getElementById("razorpay-script")) {
      resolve(true);
      return;
    }

    const script = document.createElement("script");

    script.id = "razorpay-script";
    script.src =
      "https://checkout.razorpay.com/v1/checkout.js";

    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);

    document.body.appendChild(script);
  });
};

// =======================================
// PRICE HELPER
// =======================================

const getPrice = (price) => {
  if (typeof price === "number") return price;

  return (
    Number(
      String(price || "").replace(/[₹,]/g, "")
    ) || 0
  );
};

// =======================================
// PAYMENT PAGE
// =======================================

export default function PaymentPage() {
  const router = useRouter();

  const { cartItems, clearCart } = useCart();
  const { user } = useAuth();

  const [paymentMethod, setPaymentMethod] =
    useState("COD");

  const [loading, setLoading] =
    useState(false);

  // =======================================
  // TOTAL
  // =======================================

  const total = cartItems.reduce((sum, item) => {
    const price = getPrice(item.price);
    const quantity = Number(item.quantity) || 1;

    return sum + price * quantity;
  }, 0);

  // =======================================
  // SEND ORDER CONFIRMATION EMAIL
  // =======================================

  const sendOrderConfirmationEmail = async (
    order
  ) => {
    try {
      const response = await fetch(
        "/api/send-order-email",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            order,
          }),
        }
      );

      const data =
        await response.json();

      if (!response.ok || !data.success) {
        console.error(
          "EMAIL ERROR:",
          data
        );
        return false;
      }

      console.log(
        "✅ Order Confirmation Email Sent"
      );

      return true;
    } catch (error) {
      console.error(
        "EMAIL ERROR:",
        error
      );

      return false;
    }
  };

  // =======================================
  // SEND OWNER WHATSAPP
  // =======================================

  const sendWhatsAppNotification = async (
    order
  ) => {
    try {
      const response = await fetch(
        "/api/send-whatsapp-order",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            order,
          }),
        }
      );

      const data =
        await response.json();

      if (!response.ok || !data.success) {
        console.error(
          "OWNER WHATSAPP ERROR:",
          data
        );

        return false;
      }

      console.log(
        "✅ Owner WhatsApp Sent"
      );

      return true;
    } catch (error) {
      console.error(
        "OWNER WHATSAPP ERROR:",
        error
      );

      return false;
    }
  };

  // =======================================
  // SEND CUSTOMER WHATSAPP
  // =======================================

  const sendCustomerWhatsApp = async (
    order
  ) => {
    try {
      const response = await fetch(
        "/api/send-customer-whatsapp",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            order,
          }),
        }
      );

      const data =
        await response.json();

      if (!response.ok || !data.success) {
        console.error(
          "CUSTOMER WHATSAPP ERROR:",
          data
        );

        return false;
      }

      console.log(
        "✅ Customer WhatsApp Sent"
      );

      return true;
    } catch (error) {
      console.error(
        "CUSTOMER WHATSAPP ERROR:",
        error
      );

      return false;
    }
  };

  // =======================================
  // SAVE ORDER TO DATABASE
  // =======================================
    const saveOrderToDatabase = async (
    shipping,
    method,
    razorpayOrderId = null,
    razorpayPaymentId = null
  ) => {
    // =======================================
    // LOGIN CHECK
    // =======================================

    if (!user?.id) {
      toast.error(
        "Please login before placing an order."
      );

      return {
        error: new Error(
          "User not authenticated"
        ),
        order: null,
      };
    }

    // =======================================
    // CLEAN CART ITEMS
    // =======================================

    const cleanItems = cartItems.map((item) => ({
      id: item.id,
      name: item.name,
      image: item.image || "",
      quantity: Number(item.quantity) || 1,
      price: getPrice(item.price),
    }));

    // =======================================
    // INSERT ORDER
    // =======================================

    const { data, error } = await supabase
      .from("orders")
      .insert([
        {
          user_id: user.id,

          customer_name:
            shipping.name || "",

          customer_email:
            user.email || "",

          customer_phone:
            shipping.phone || "",

          address:
            shipping.address || "",

          city:
            shipping.city || "",

          state:
            shipping.state || "",

          pincode:
            shipping.pincode || "",

          payment_method: method,

          payment_status:
            method === "COD"
              ? "Pending"
              : "Paid",

          items: cleanItems,

          total: total,

          status: "Pending",

          razorpay_order_id:
            razorpayOrderId,

          razorpay_payment_id:
            razorpayPaymentId,
        },
      ])
      .select()
      .single();

    if (error) {
      console.error(
        "ORDER SAVE ERROR:",
        error
      );

      return {
        error,
        order: null,
      };
    }

    console.log(
      "✅ Order Saved Successfully"
    );

    return {
      error: null,
      order: data,
    };
  };

  // =======================================
  // DECREASE PRODUCT STOCK
  // =======================================

  const decreaseStockAfterOrder =
    async () => {
      try {
        const orderItems =
          cartItems.map((item) => ({
            id: item.id,
            quantity:
              Number(item.quantity) || 1,
          }));

        const { error } =
          await supabase.rpc(
            "decrease_product_stock",
            {
              order_items: orderItems,
            }
          );

        if (error) {
          console.error(
            "STOCK UPDATE ERROR:",
            error
          );

          return false;
        }

        console.log(
          "✅ Stock Updated"
        );

        return true;
      } catch (error) {
        console.error(
          "STOCK EXCEPTION:",
          error
        );

        return false;
      }
    };

  // =======================================
  // PLACE ORDER
  // =======================================
    const handlePlaceOrder = async () => {
    if (loading) return;

    // =======================================
    // LOGIN CHECK
    // =======================================

    if (!user?.id) {
      toast.error(
        "Please login before placing an order."
      );

      router.push("/login");

      return;
    }

    // =======================================
    // EMPTY CART CHECK
    // =======================================

    if (cartItems.length === 0) {
      toast.error("Your cart is empty!");
      return;
    }

    setLoading(true);

    try {
      // =======================================
      // GET SHIPPING ADDRESS
      // =======================================

      const savedShipping =
        localStorage.getItem(
          "shippingAddress"
        );

      if (!savedShipping) {
        toast.error(
          "Shipping address not found!"
        );

        router.push("/checkout");

        setLoading(false);

        return;
      }

      let shipping;

      try {
        shipping =
          JSON.parse(savedShipping);
      } catch (error) {
        console.error(error);

        toast.error(
          "Invalid shipping address!"
        );

        setLoading(false);

        return;
      }

      // =======================================
      // CASH ON DELIVERY
      // =======================================

      if (paymentMethod === "COD") {
        const result =
          await saveOrderToDatabase(
            shipping,
            "COD"
          );

        if (result.error) {
          toast.error(
            "Order could not be placed!"
          );

          setLoading(false);

          return;
        }

        // =======================================
        // UPDATE STOCK
        // =======================================

        await decreaseStockAfterOrder();

        // =======================================
        // SEND EMAIL
        // =======================================

        await sendOrderConfirmationEmail(
          result.order
        );

        // =======================================
        // SEND OWNER WHATSAPP
        // =======================================

        await sendWhatsAppNotification(
          result.order
        );

        // =======================================
        // SEND CUSTOMER WHATSAPP
        // =======================================

        await sendCustomerWhatsApp(
          result.order
        );

        // =======================================
        // CLEAR CART
        // =======================================

        clearCart();

        localStorage.removeItem(
          "shippingAddress"
        );

        toast.success(
          "Order Placed Successfully 🎉"
        );

        router.replace(
          "/order-success"
        );

        return;
      }

      // =======================================
      // LOAD RAZORPAY
      // =======================================

      const loaded =
        await loadRazorpay();

      if (!loaded) {
        toast.error(
          "Unable to load Razorpay!"
        );

        setLoading(false);

        return;
      }

      // =======================================
      // CREATE RAZORPAY ORDER
      // =======================================

      const response = await fetch(
        "/api/create-order",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            amount: total,
          }),
        }
      );

      const data =
        await response.json();

      if (
        !response.ok ||
        !data.success
      ) {
        toast.error(
          data.message ||
            "Unable to create Razorpay Order!"
        );

        setLoading(false);

        return;
      }

      // =======================================
      // RAZORPAY OPTIONS
      // =======================================

      const options = {
        key:
          process.env
            .NEXT_PUBLIC_RAZORPAY_KEY_ID,

        amount:
          data.order.amount,

        currency:
          data.order.currency,

        order_id:
          data.order.id,

        name: "AMORIA",

        description:
          "Premium Handmade Resin Art",

        prefill: {
          name:
            shipping.name || "",

          email:
            user.email || "",

          contact:
            shipping.phone || "",
        },

        theme: {
          color: "#7E22CE",
        },

        // =======================================
        // PAYMENT SUCCESS
        // =======================================
                handler: async function (payment) {
          try {
            toast.loading(
              "Verifying payment...",
              {
                id: "payment-verification",
              }
            );

            // =======================================
            // VERIFY PAYMENT
            // =======================================

            const verifyResponse =
              await fetch(
                "/api/verify-payment",
                {
                  method: "POST",

                  headers: {
                    "Content-Type":
                      "application/json",
                  },

                  body: JSON.stringify({
                    razorpay_order_id:
                      payment.razorpay_order_id,

                    razorpay_payment_id:
                      payment.razorpay_payment_id,

                    razorpay_signature:
                      payment.razorpay_signature,
                  }),
                }
              );

            const verifyData =
              await verifyResponse.json();

            toast.dismiss(
              "payment-verification"
            );

            if (
              !verifyResponse.ok ||
              !verifyData.success
            ) {
              toast.error(
                "Payment Verification Failed!"
              );

              setLoading(false);

              return;
            }

            // =======================================
            // SAVE ORDER
            // =======================================

            const result =
              await saveOrderToDatabase(
                shipping,
                "Online",
                payment.razorpay_order_id,
                payment.razorpay_payment_id
              );

            if (result.error) {
              toast.error(
                "Payment Successful but Order Save Failed!"
              );

              setLoading(false);

              return;
            }

            // =======================================
            // UPDATE STOCK
            // =======================================

            await decreaseStockAfterOrder();

            // =======================================
            // SEND EMAIL
            // =======================================

            await sendOrderConfirmationEmail(
              result.order
            );

            // =======================================
            // SEND OWNER WHATSAPP
            // =======================================

            await sendWhatsAppNotification(
              result.order
            );

            // =======================================
            // SEND CUSTOMER WHATSAPP
            // =======================================

            await sendCustomerWhatsApp(
              result.order
            );

            // =======================================
            // CLEAR CART
            // =======================================

            clearCart();

            localStorage.removeItem(
              "shippingAddress"
            );

            toast.success(
              "Payment Successful 🎉"
            );

            setTimeout(() => {
              router.replace(
                "/order-success"
              );
            }, 500);

          } catch (error) {
            console.error(
              "PAYMENT HANDLER ERROR:",
              error
            );

            toast.dismiss(
              "payment-verification"
            );

            toast.error(
              "Something went wrong after payment!"
            );

            setLoading(false);
          }
        },

        // =======================================
        // PAYMENT CANCELLED
        // =======================================

        modal: {
          ondismiss: function () {
            setLoading(false);

            toast(
              "Payment Cancelled"
            );
          },
        },
      };
            // =======================================
      // OPEN RAZORPAY
      // =======================================

      const razorpay =
        new window.Razorpay(options);

      // =======================================
      // PAYMENT FAILED
      // =======================================

      razorpay.on(
        "payment.failed",
        function (response) {

          console.error(
            "PAYMENT FAILED:",
            response
          );

          setLoading(false);

          toast.error(
            response?.error?.description ||
              "Payment Failed!"
          );

        }
      );

      // =======================================
      // OPEN CHECKOUT
      // =======================================

      razorpay.open();

    } catch (error) {

      console.error(
        "PLACE ORDER ERROR:",
        error
      );

      toast.error(
        error?.message ||
          "Something went wrong!"
      );

      setLoading(false);

    }
  };

  // =======================================
  // UI
  // =======================================

  return (
    <ProtectedRoute>
      <div className="max-w-6xl mx-auto px-6 py-10">

        <h1 className="text-4xl font-bold text-purple-700 mb-10">
          Payment
        </h1>

        <div className="grid md:grid-cols-2 gap-10">

          {/* PAYMENT METHOD */}

          <div className="bg-white rounded-2xl shadow-lg p-8">

            <h2 className="text-2xl font-bold mb-6">
              Select Payment Method
            </h2>

            <div className="space-y-5">

              {/* COD */}

              <label
                className={`flex items-center gap-3 border rounded-xl p-4 cursor-pointer transition ${
                  paymentMethod === "COD"
                    ? "border-purple-600 bg-purple-50"
                    : "border-gray-200"
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  checked={paymentMethod === "COD"}
                  onChange={() =>
                    setPaymentMethod("COD")
                  }
                />

                <div>
                  <p className="font-semibold">
                    Cash On Delivery
                  </p>

                  <p className="text-sm text-gray-500">
                    Pay when your order arrives
                  </p>
                </div>

              </label>

              {/* ONLINE */}

              <label
                className={`flex items-center gap-3 border rounded-xl p-4 cursor-pointer transition ${
                  paymentMethod === "Online"
                    ? "border-purple-600 bg-purple-50"
                    : "border-gray-200"
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  checked={paymentMethod === "Online"}
                  onChange={() =>
                    setPaymentMethod("Online")
                  }
                />

                <div>
                  <p className="font-semibold">
                    Online Payment
                  </p>

                  <p className="text-sm text-gray-500">
                    Secure payment with Razorpay
                  </p>
                </div>

              </label>

            </div>

          </div>
                    {/* ORDER SUMMARY */}

          <div className="bg-white rounded-2xl shadow-lg p-8">

            <h2 className="text-2xl font-bold mb-6">
              Order Summary
            </h2>

            <div className="space-y-4">

              {cartItems.map((item) => {

                const price =
                  getPrice(item.price);

                const quantity =
                  Number(item.quantity) || 1;

                return (
                  <div
                    key={item.id}
                    className="flex justify-between items-center gap-4"
                  >

                    <div>

                      <p className="font-medium">
                        {item.name}
                      </p>

                      <p className="text-sm text-gray-500">
                        ₹
                        {price.toLocaleString("en-IN")} × {quantity}
                      </p>

                    </div>

                    <span className="font-semibold">
                      ₹
                      {(price * quantity).toLocaleString("en-IN")}
                    </span>

                  </div>
                );

              })}

            </div>

            <hr className="my-6" />

            <div className="flex justify-between text-2xl font-bold text-purple-700">

              <span>Total</span>

              <span>
                ₹{total.toLocaleString("en-IN")}
              </span>

            </div>

            <button
              onClick={handlePlaceOrder}
              disabled={
                loading ||
                cartItems.length === 0
              }
              className="
                w-full
                mt-8
                bg-purple-700
                hover:bg-purple-800
                disabled:bg-gray-400
                disabled:cursor-not-allowed
                text-white
                py-4
                rounded-xl
                font-semibold
                transition
              "
            >
              {loading
                ? paymentMethod === "COD"
                  ? "Placing Order..."
                  : "Processing Payment..."
                : paymentMethod === "COD"
                ? "Place Order"
                : "Pay Securely"}
            </button>

          </div>

        </div>

      </div>

    </ProtectedRoute>
  );
}