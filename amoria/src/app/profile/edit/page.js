"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useAuth } from "@/context/AuthContext";

export default function EditProfilePage() {
  const { user, login } = useAuth();
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setEmail(user.email || "");
      setPhone(user.phone || "");
      setAddress(user.address || "");
    }
  }, [user]);

  const handleSave = (e) => {
    e.preventDefault();

    const updatedUser = {
      ...user,
      name,
      email,
      phone,
      address,
    };

    localStorage.setItem("user", JSON.stringify(updatedUser));

    login(updatedUser);

    alert("Profile Updated Successfully!");

    router.push("/profile");
  };

  return (
    <ProtectedRoute>
      <div className="max-w-3xl mx-auto py-10 px-6">

        <h1 className="text-4xl font-bold text-purple-700 mb-8">
          ✏️ Edit Profile
        </h1>

        <form
          onSubmit={handleSave}
          className="bg-white shadow-xl rounded-3xl p-8 space-y-5"
        >

          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border rounded-lg px-4 py-3"
            required
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border rounded-lg px-4 py-3"
            required
          />

          <input
            type="tel"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full border rounded-lg px-4 py-3"
          />

          <textarea
            placeholder="Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            rows={4}
            className="w-full border rounded-lg px-4 py-3"
          />

          <button
            type="submit"
            className="w-full bg-purple-700 text-white py-3 rounded-xl hover:bg-purple-800 transition"
          >
            Save Changes
          </button>

        </form>

      </div>
    </ProtectedRoute>
  );
}