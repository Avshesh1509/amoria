"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import toast from "react-hot-toast";

export default function SettingsPage() {

  const [loading, setLoading] = useState(false);

  const [settings, setSettings] = useState({
  store_name: "AMORIA",

  email: "",

  phone: "",

  whatsapp: "",

  address: "",

  instagram: "",

  facebook: "",

  shipping_charge: 0,

  free_shipping: 999,

  currency: "INR",

  support_email: "",

  support_phone: "",

  footer_text: "",

  copyright: "",

  maintenance_mode: false,
});

  // ============================
  // FETCH SETTINGS
  // ============================

  const fetchSettings = async () => {

    setLoading(true);

    const { data, error } = await supabase
      .from("settings")
      .select("*")
      .limit(1)
      .single();

    if (!error && data) {

      setSettings(data);

    }

    setLoading(false);

  };

  useEffect(() => {

    fetchSettings();

  }, []);
    // ============================
  // HANDLE INPUT CHANGE
  // ============================

  const handleChange = (e) => {

    const { name, value } = e.target;

    setSettings((prev) => ({
      ...prev,
      [name]:
        name === "shipping_charge" ||
        name === "free_shipping"
          ? Number(value)
          : value,
    }));

  };

  // ============================
  // SAVE SETTINGS
  // ============================

  const saveSettings = async () => {

    setLoading(true);

    const payload = {
      ...settings,
      updated_at: new Date().toISOString(),
    };

    // Check if settings row already exists
    const { data: existing } = await supabase
      .from("settings")
      .select("id")
      .limit(1)
      .single();

    let error;

    if (existing?.id) {

      ({ error } = await supabase
        .from("settings")
        .update(payload)
        .eq("id", existing.id));

    } else {

      ({ error } = await supabase
        .from("settings")
        .insert([payload]));

    }

    setLoading(false);

    if (error) {

      console.error(error);

      toast.error("Failed to save settings");

      return;

    }

    toast.success("Settings Saved Successfully ✅");

    fetchSettings();

  };
    return (
    <div className="space-y-8">

      {/* ============================
          HEADER
      ============================ */}

      <div className="flex items-center justify-between">

        <div>

          <h1 className="text-4xl font-bold text-gray-800">
            Settings
          </h1>

          <p className="text-gray-500 mt-2">
            Manage your AMORIA store settings.
          </p>

        </div>

        <button
          onClick={saveSettings}
          disabled={loading}
          className="bg-purple-700 hover:bg-purple-800 disabled:bg-gray-400 text-white px-6 py-3 rounded-xl font-semibold transition"
        >
          {loading ? "Saving..." : "Save Settings"}
        </button>

      </div>

      {/* ============================
          STORE INFORMATION
      ============================ */}

      <div className="bg-white rounded-2xl shadow-sm border p-8">

        <h2 className="text-2xl font-bold mb-6">
          Store Information
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

          {/* Store Name */}

          <div>

            <label className="block mb-2 font-medium">
              Store Name
            </label>

            <input
              type="text"
              name="store_name"
              value={settings.store_name}
              onChange={handleChange}
              className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-purple-600 outline-none"
            />

          </div>

          {/* Email */}

          <div>

            <label className="block mb-2 font-medium">
              Email
            </label>

            <input
              type="email"
              name="email"
              value={settings.email}
              onChange={handleChange}
              className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-purple-600 outline-none"
            />

          </div>

          {/* Phone */}

          <div>

            <label className="block mb-2 font-medium">
              Phone
            </label>

            <input
              type="text"
              name="phone"
              value={settings.phone}
              onChange={handleChange}
              className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-purple-600 outline-none"
            />

          </div>

          {/* WhatsApp */}

          <div>

            <label className="block mb-2 font-medium">
              WhatsApp
            </label>

            <input
              type="text"
              name="whatsapp"
              value={settings.whatsapp}
              onChange={handleChange}
              className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-purple-600 outline-none"
            />

          </div>

        </div>

      </div>
            {/* ============================
          ADDRESS & SHIPPING
      ============================ */}

      <div className="bg-white rounded-2xl shadow-sm border p-8">

        <h2 className="text-2xl font-bold mb-6">
          Address & Shipping
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

          {/* Address */}

          <div className="md:col-span-2">

            <label className="block mb-2 font-medium">
              Store Address
            </label>

            <textarea
              name="address"
              rows={4}
              value={settings.address}
              onChange={handleChange}
              className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-purple-600 resize-none"
            />

          </div>

          {/* Shipping Charge */}

          <div>

            <label className="block mb-2 font-medium">
              Shipping Charge (₹)
            </label>

            <input
              type="number"
              name="shipping_charge"
              value={settings.shipping_charge}
              onChange={handleChange}
              className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-purple-600"
            />

          </div>

          {/* Free Shipping */}

          <div>

            <label className="block mb-2 font-medium">
              Free Shipping Above (₹)
            </label>

            <input
              type="number"
              name="free_shipping"
              value={settings.free_shipping}
              onChange={handleChange}
              className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-purple-600"
            />

          </div>

        </div>

      </div>

      {/* ============================
          SOCIAL MEDIA
      ============================ */}

      <div className="bg-white rounded-2xl shadow-sm border p-8">

        <h2 className="text-2xl font-bold mb-6">
          Social Media
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

          {/* Instagram */}

          <div>

            <label className="block mb-2 font-medium">
              Instagram
            </label>

            <input
              type="text"
              name="instagram"
              value={settings.instagram}
              onChange={handleChange}
              className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-purple-600"
            />

          </div>

          {/* Facebook */}

          <div>

            <label className="block mb-2 font-medium">
              Facebook
            </label>

            <input
              type="text"
              name="facebook"
              value={settings.facebook}
              onChange={handleChange}
              className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-purple-600"
            />

          </div>

        </div>

      </div>
            {/* ============================
          CONTACT INFORMATION
      ============================ */}

      <div className="bg-white rounded-2xl shadow-sm border p-8">

        <h2 className="text-2xl font-bold mb-6">
          Contact Information
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

          {/* Support Email */}

          <div>

            <label className="block mb-2 font-medium">
              Support Email
            </label>

            <input
              type="email"
              name="support_email"
              value={settings.support_email}
              onChange={handleChange}
              className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-purple-600"
            />

          </div>

          {/* Support Phone */}

          <div>

            <label className="block mb-2 font-medium">
              Support Phone
            </label>

            <input
              type="text"
              name="support_phone"
              value={settings.support_phone}
              onChange={handleChange}
              className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-purple-600"
            />

          </div>

        </div>

      </div>

      {/* ============================
          FOOTER SETTINGS
      ============================ */}

      <div className="bg-white rounded-2xl shadow-sm border p-8">

        <h2 className="text-2xl font-bold mb-6">
          Footer Settings
        </h2>

        <div className="space-y-6">

          {/* Footer Text */}

          <div>

            <label className="block mb-2 font-medium">
              Footer Text
            </label>

            <textarea
              name="footer_text"
              rows={3}
              value={settings.footer_text}
              onChange={handleChange}
              className="w-full border rounded-xl px-4 py-3 resize-none outline-none focus:ring-2 focus:ring-purple-600"
            />

          </div>

          {/* Copyright */}

          <div>

            <label className="block mb-2 font-medium">
              Copyright Text
            </label>

            <input
              type="text"
              name="copyright"
              value={settings.copyright}
              onChange={handleChange}
              className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-purple-600"
            />

          </div>

        </div>

      </div>

      {/* ============================
          STORE OPTIONS
      ============================ */}

      <div className="bg-white rounded-2xl shadow-sm border p-8">

        <h2 className="text-2xl font-bold mb-6">
          Store Options
        </h2>

        <div className="space-y-5">

          {/* Maintenance Mode */}

          <label className="flex items-center justify-between border rounded-xl p-4">

            <div>

              <p className="font-semibold">
                Maintenance Mode
              </p>

              <p className="text-sm text-gray-500">
                Disable customer access temporarily.
              </p>

            </div>

            <input
              type="checkbox"
              name="maintenance_mode"
              checked={settings.maintenance_mode}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  maintenance_mode: e.target.checked,
                })
              }
              className="w-5 h-5"
            />

          </label>

        </div>

      </div>
          </div>
  );
}