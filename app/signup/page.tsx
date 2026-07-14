"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = () => {
    if (!name || !email || !password) {
      alert("Please fill all fields");
      return;
    }

    // Save user locally
    localStorage.setItem(
      "user",
      JSON.stringify({
        name,
        email,
      })
    );

    alert("Account Created Successfully 🎉");

    router.push("/login");
  };

  return (
    <section className="min-h-screen bg-green-50 flex items-center justify-center px-6">
      <div className="bg-white p-10 rounded-3xl shadow-xl w-full max-w-md">

        <h1 className="text-5xl font-bold text-green-700 text-center">
          Create Account 🌱
        </h1>

        <p className="text-gray-600 text-center mt-3">
          Join ReVIBE and transform waste into value.
        </p>

        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-8 w-full border p-3 rounded-xl"
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-4 w-full border p-3 rounded-xl"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mt-4 w-full border p-3 rounded-xl"
        />

        <button
          onClick={handleSignup}
          className="mt-6 w-full bg-green-700 text-white py-3 rounded-full font-bold hover:bg-green-800 transition"
        >
          Sign Up 🚀
        </button>

        <p className="text-center mt-5 text-gray-600">
          Already have an account?{" "}
          <a href="/login" className="text-green-700 font-bold">
            Login
          </a>
        </p>

      </div>
    </section>
  );
}