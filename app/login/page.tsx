"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!email || !password) {
      alert("Please enter email and password.");
      return;
    }

    // Temporary login storage
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("userEmail", email);

    alert("Login Successful 🎉");

    router.push("/");
  };

  return (
    <section className="min-h-screen bg-green-50 flex items-center justify-center px-6">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-10 rounded-3xl shadow-xl w-full max-w-md"
      >
        <h1 className="text-4xl font-bold text-green-700 text-center">
          Welcome Back 👋
        </h1>

        <p className="text-gray-600 text-center mt-3">
          Login to continue using ReVIBE.
        </p>

        {/* Email */}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-8 w-full border border-gray-300 p-3 rounded-xl outline-none focus:border-green-600"
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mt-4 w-full border border-gray-300 p-3 rounded-xl outline-none focus:border-green-600"
        />

        {/* Login Button */}
        <button
          onClick={handleLogin}
          className="mt-6 w-full bg-green-700 text-white py-3 rounded-full font-bold hover:bg-green-800 transition"
        >
          Login 🔐
        </button>

        {/* Signup Link */}
        <p className="text-center mt-5 text-gray-600">
          Don't have an account?{" "}
          <a
            href="/signup"
            className="text-green-700 font-bold hover:underline"
          >
            Sign Up
          </a>
        </p>

      </motion.div>

    </section>
  );
}