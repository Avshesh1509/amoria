"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
} from "react-icons/fi";
import {
  FcGoogle,
} from "react-icons/fc";

import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

import { useAuth } from "@/context/AuthContext";
import toast from "react-hot-toast";

export default function LoginPage() {

  const router = useRouter();
  const searchParams = useSearchParams();

  const { login } = useAuth();

  const [email, setEmail] = useState("");

  const [password, setPassword] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [rememberMe, setRememberMe] =
    useState(true);

  const [loading, setLoading] =
    useState(false);

  const handleLogin = async (e) => {

    e.preventDefault();

    setLoading(true);

    const error = await login(
      email,
      password
    );

    setLoading(false);

    if (error) {
      toast.error(error.message);
      return;
    }

    if (rememberMe) {

      localStorage.setItem(
        "rememberMe",
        "true"
      );

    } else {

      localStorage.removeItem(
        "rememberMe"
      );

    }

    toast.success(
      "Welcome Back ❤️"
    );

    const redirect =
      searchParams.get("redirect");

    setTimeout(() => {

      if (redirect) {

        router.push(redirect);

      } else {

        router.push("/");

      }

    }, 1200);

  };
  return (
  <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-violet-950 via-purple-900 to-fuchsia-900">

    {/* Animated Background Blobs */}

    <motion.div
      animate={{
        x: [0, 120, 0],
        y: [0, -80, 0],
        scale: [1, 1.3, 1],
      }}
      transition={{
        duration: 18,
        repeat: Infinity,
      }}
      className="absolute -top-40 -left-32 w-[420px] h-[420px] rounded-full bg-pink-500/30 blur-3xl"
    />

    <motion.div
      animate={{
        x: [0, -150, 0],
        y: [0, 80, 0],
        scale: [1, 1.2, 1],
      }}
      transition={{
        duration: 20,
        repeat: Infinity,
      }}
      className="absolute top-20 right-0 w-[380px] h-[380px] rounded-full bg-violet-500/30 blur-3xl"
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
      className="absolute bottom-0 left-1/3 w-[300px] h-[300px] rounded-full bg-cyan-500/20 blur-3xl"
    />

    {/* Glass Card */}

    <div className="relative z-10 flex min-h-screen items-center justify-center px-6">

      <motion.div

        initial={{
          opacity: 0,
          y: 60,
          scale: .95,
        }}

        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}

        transition={{
          duration: .8,
        }}

        whileHover={{
          y: -5,
        }}

        className="w-full max-w-md rounded-[35px]
        border border-white/20
        bg-white/10
        backdrop-blur-3xl
        shadow-[0_20px_80px_rgba(0,0,0,.35)]
        p-10"

      >

        <motion.h1

          initial={{opacity:0,y:-20}}
          animate={{opacity:1,y:0}}
          transition={{delay:.2}}

          className="text-5xl font-extrabold text-center text-white"

        >

          Welcome 👋

        </motion.h1>

        <motion.p

          initial={{opacity:0}}
          animate={{opacity:1}}
          transition={{delay:.4}}

          className="text-center text-gray-200 mt-4 mb-10"

        >

          Login to continue your Resin Art Journey

        </motion.p>

        <form
          onSubmit={handleLogin}
          className="space-y-6"
        >
          {/* Email */}

<div className="relative">

  <FiMail
    className="absolute left-4 top-1/2 -translate-y-1/2 text-xl text-gray-300"
  />

  <input
    type="email"
    placeholder="Email Address"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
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
    placeholder="Password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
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
    className="absolute right-4 top-1/2 -translate-y-1/2
    text-xl text-gray-300 hover:text-white transition"
  >

    {showPassword ? <FiEyeOff /> : <FiEye />}

  </button>

</div>

{/* Remember + Forgot */}

<div className="flex items-center justify-between text-sm">

  <label className="flex items-center gap-2 text-gray-200">

    <input
      type="checkbox"
      checked={rememberMe}
      onChange={(e) => setRememberMe(e.target.checked)}
      className="accent-pink-500"
    />

    Remember Me

  </label>

  <Link
    href="/forgot-password"
    className="text-pink-300 hover:text-white transition"
  >
    Forgot Password?
  </Link>

</div>
          {/* Login Button */}

          <motion.button
            whileHover={{
              scale: 1.03,
            }}
            whileTap={{
              scale: 0.97,
            }}
            type="submit"
            disabled={loading}
            className="w-full rounded-2xl bg-gradient-to-r
            from-pink-500 via-purple-600 to-violet-700
            py-4 font-semibold text-white shadow-xl
            transition-all duration-300
            hover:shadow-pink-500/40
            disabled:opacity-60"
          >

            {loading ? (
              <div className="flex items-center justify-center gap-3">

                <div className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin"></div>

                Logging In...

              </div>
            ) : (
              "Login →"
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
            font-semibold text-gray-700
            flex items-center justify-center gap-3
            hover:scale-[1.02]
            transition-all duration-300"
          >

            <FcGoogle className="text-2xl" />

            Continue with Google

          </button>

        </form>

        {/* Bottom */}

        <p className="text-center mt-8 text-gray-200">

          Don't have an account?{" "}

          <Link
            href="/signup"
            className="font-semibold text-pink-300 hover:text-white transition"
          >
            Create One
          </Link>

        </p>

      </motion.div>

    </div>

  </div>

);

}