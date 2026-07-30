"use client";

import { useState } from "react";

export default function TestEmailPage() {

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const sendTestEmail = async () => {

    if (!email) {
      setMessage("Please enter email");
      return;
    }

    setLoading(true);
    setMessage("");

    try {

      const response = await fetch(
        "/api/send-test-email",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        setMessage(
          data.message ||
          "Email sending failed"
        );

        return;
      }

      setMessage(
        "✅ Test email sent successfully!"
      );

    } catch (error) {

      console.error(error);

      setMessage(
        "❌ Something went wrong"
      );

    } finally {

      setLoading(false);

    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-purple-50 px-6">

      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">

        <h1 className="text-3xl font-bold text-purple-700 mb-3">
          AMORIA Email Test
        </h1>

        <p className="text-gray-500 mb-6">
          Send a test email before connecting
          it to orders.
        </p>

        <input
          type="email"
          placeholder="Enter email address"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-purple-500"
        />

        <button
          onClick={sendTestEmail}
          disabled={loading}
          className="w-full mt-5 bg-purple-700 hover:bg-purple-800 disabled:bg-gray-400 text-white py-3 rounded-xl font-semibold"
        >
          {loading
            ? "Sending..."
            : "Send Test Email"}
        </button>

        {message && (
          <p className="mt-5 text-center font-semibold">
            {message}
          </p>
        )}

      </div>

    </div>
  );
}