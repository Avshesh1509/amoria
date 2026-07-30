"use client";

import { useState } from "react";
import { motion } from "framer-motion";

import {
  FiUser,
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
} from "react-icons/fi";

import { FcGoogle } from "react-icons/fc";

import Link from "next/link";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function SignupPage() {

  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const [showPassword, setShowPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const passwordStrength =
    form.password.length >= 10
      ? "Strong"
      : form.password.length >= 6
      ? "Medium"
      : form.password.length > 0
      ? "Weak"
      : "";

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (
      form.password !==
      form.confirmPassword
    ) {
      toast.error("Passwords do not match!");
      return;
    }

    if (form.password.length < 6) {
      toast.error(
        "Password must be at least 6 characters."
      );
      return;
    }

    setLoading(true);

    const { error } =
      await supabase.auth.signUp({

        email: form.email,

        password: form.password,

        options: {

          data: {
            name: form.name,
          },

        },

      });

    setLoading(false);

    if (error) {
      toast.error(error.message);
      return;
    }

    toast.success(
      "Verification email sent successfully 🎉"
    );

    setForm({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    });

    setTimeout(() => {
      router.push("/login");
    }, 2000);
  };

  return (
      

    

<div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-violet-950 via-purple-900 to-fuchsia-900">

  {/* Animated Background */}

  <motion.div
    animate={{
      x: [0, 120, 0],
      y: [0, -100, 0],
      scale: [1, 1.3, 1],
    }}
    transition={{
      duration: 18,
      repeat: Infinity,
    }}
    className="absolute -top-40 -left-40 h-[450px] w-[450px] rounded-full bg-pink-500/30 blur-3xl"
  />

  <motion.div
    animate={{
      x: [0, -120, 0],
      y: [0, 100, 0],
      scale: [1, 1.2, 1],
    }}
    transition={{
      duration: 20,
      repeat: Infinity,
    }}
    className="absolute top-0 right-0 h-[420px] w-[420px] rounded-full bg-violet-500/30 blur-3xl"
  />

  <motion.div
    animate={{
      y: [0, -120, 0],
      scale: [1, 1.4, 1],
    }}
    transition={{
      duration: 22,
      repeat: Infinity,
    }}
    className="absolute bottom-0 left-1/3 h-[320px] w-[320px] rounded-full bg-cyan-500/20 blur-3xl"
  />

  {/* Card */}

  <div className="relative z-10 flex min-h-screen items-center justify-center px-6">

    <motion.div

      initial={{
        opacity:0,
        y:60,
        scale:.95,
      }}

      animate={{
        opacity:1,
        y:0,
        scale:1,
      }}

      transition={{
        duration:.8,
      }}

      whileHover={{
        y:-5,
      }}

      className="w-full max-w-md rounded-[35px]
      border border-white/20
      bg-white/10
      backdrop-blur-3xl
      shadow-[0_20px_80px_rgba(0,0,0,.35)]
      p-10"

    >

      <motion.h1

        initial={{
          opacity:0,
          y:-20,
        }}

        animate={{
          opacity:1,
          y:0,
        }}

        transition={{
          delay:.2,
        }}

        className="text-center text-5xl font-extrabold text-white"

      >

        Join AMORIA

      </motion.h1>

      <motion.p

        initial={{
          opacity:0,
        }}

        animate={{
          opacity:1,
        }}

        transition={{
          delay:.4,
        }}

        className="mt-4 mb-10 text-center text-gray-200"

      >

        Create your premium resin art account ✨

      </motion.p>

      <form
        onSubmit={handleSubmit}
        className="space-y-6"
      >
        {/* Full Name */}

<div className="relative">

  <FiUser
    className="absolute left-4 top-1/2 -translate-y-1/2 text-xl text-gray-300"
  />

  <input
    type="text"
    name="name"
    placeholder="Full Name"
    value={form.name}
    onChange={handleChange}
    required
    className="w-full rounded-2xl bg-white/10 border border-white/20
    text-white placeholder:text-gray-300
    py-4 pl-12 pr-4
    outline-none
    transition-all duration-300
    focus:border-pink-400
    focus:ring-4 focus:ring-pink-400/20"
  />

</div>

{/* Email */}

<div className="relative">

  <FiMail
    className="absolute left-4 top-1/2 -translate-y-1/2 text-xl text-gray-300"
  />

  <input
    type="email"
    name="email"
    placeholder="Email Address"
    value={form.email}
    onChange={handleChange}
    required
    className="w-full rounded-2xl bg-white/10 border border-white/20
    text-white placeholder:text-gray-300
    py-4 pl-12 pr-4
    outline-none
    transition-all duration-300
    focus:border-pink-400
    focus:ring-4 focus:ring-pink-400/20"
  />

</div>

{/* Password */}

<div className="relative">

  <FiLock
    className="absolute left-4 top-1/2 -translate-y-1/2 text-xl text-gray-300"
  />

  <input
    type={showPassword ? "text" : "password"}
    name="password"
    placeholder="Password"
    value={form.password}
    onChange={handleChange}
    required
    className="w-full rounded-2xl bg-white/10 border border-white/20
    text-white placeholder:text-gray-300
    py-4 pl-12 pr-14
    outline-none
    transition-all duration-300
    focus:border-pink-400
    focus:ring-4 focus:ring-pink-400/20"
  />

  <button
    type="button"
    onClick={() => setShowPassword(!showPassword)}
    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300 hover:text-white"
  >
    {showPassword ? <FiEyeOff /> : <FiEye />}
  </button>

</div>

{/* Password Strength */}

{passwordStrength && (

<div>

  <div className="flex justify-between text-sm text-gray-300 mb-2">

    <span>Password Strength</span>

    <span
      className={
        passwordStrength === "Strong"
          ? "text-green-400"
          : passwordStrength === "Medium"
          ? "text-yellow-400"
          : "text-red-400"
      }
    >
      {passwordStrength}
    </span>

  </div>

  <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">

    <div
      className={`h-full transition-all duration-500 ${
        passwordStrength === "Strong"
          ? "w-full bg-green-500"
          : passwordStrength === "Medium"
          ? "w-2/3 bg-yellow-400"
          : "w-1/3 bg-red-500"
      }`}
    />

  </div>

</div>

)}

{/* Confirm Password */}

<div className="relative">

  <FiLock
    className="absolute left-4 top-1/2 -translate-y-1/2 text-xl text-gray-300"
  />

  <input
    type={showConfirmPassword ? "text" : "password"}
    name="confirmPassword"
    placeholder="Confirm Password"
    value={form.confirmPassword}
    onChange={handleChange}
    required
    className="w-full rounded-2xl bg-white/10 border border-white/20
    text-white placeholder:text-gray-300
    py-4 pl-12 pr-14
    outline-none
    transition-all duration-300
    focus:border-pink-400
    focus:ring-4 focus:ring-pink-400/20"
  />

  <button
    type="button"
    onClick={() =>
      setShowConfirmPassword(!showConfirmPassword)
    }
    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300 hover:text-white"
  >
    {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
  </button>

</div>

{/* Password Match */}

{form.confirmPassword && (

<p
  className={`text-sm ${
    form.password === form.confirmPassword
      ? "text-green-400"
      : "text-red-400"
  }`}
>

  {form.password === form.confirmPassword
    ? "✔ Passwords Match"
    : "✖ Passwords Don't Match"}

</p>

)}
          {/* Create Account Button */}

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            disabled={loading}
            className="w-full rounded-2xl bg-gradient-to-r
            from-pink-500 via-purple-600 to-violet-700
            py-4 font-semibold text-white
            shadow-xl
            hover:shadow-pink-500/40
            transition-all duration-300
            disabled:opacity-60"
          >

            {loading ? (

              <div className="flex items-center justify-center gap-3">

                <div className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin"></div>

                Creating Account...

              </div>

            ) : (

              "Create Account →"

            )}

          </motion.button>

          {/* Divider */}

          <div className="flex items-center gap-4">

            <div className="h-px flex-1 bg-white/20"></div>

            <span className="text-gray-300 text-sm">
              OR
            </span>

            <div className="h-px flex-1 bg-white/20"></div>

          </div>

          {/* Google Button */}

          <button
            type="button"
            className="w-full rounded-2xl bg-white py-4
            flex items-center justify-center gap-3
            font-semibold text-gray-700
            hover:scale-[1.02]
            transition-all duration-300"
          >

            <FcGoogle className="text-2xl" />

            Continue with Google

          </button>

        </form>

        {/* Bottom */}

        <p className="mt-8 text-center text-gray-200">

          Already have an account?{" "}

          <Link
            href="/login"
            className="font-semibold text-pink-300 hover:text-white transition"
          >

            Login

          </Link>

        </p>

      </motion.div>

    </div>

  </div>

);

}