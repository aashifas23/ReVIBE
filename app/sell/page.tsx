"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function SellPage() {
  const router = useRouter();

  const [productName, setProductName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [sellerName, setSellerName] = useState("");
  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleImage = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setImage(reader.result as string);
    };

    reader.readAsDataURL(file);
  };

  const handleSubmit = async () => {
    if (
      !productName ||
      !description ||
      !price ||
      !sellerName ||
      !image
    ) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);

    const { error } = await supabase
      .from("products")
      .insert([
        {
          product_name: productName,
          description: description,
          image_url: image,
          price: Number(price),
          seller_name: sellerName,
        },
      ]);

    setLoading(false);

    if (error) {
      console.log(error);
      alert("Failed to list product");
      return;
    }

    alert("🎉 Product listed successfully!");

    router.push("/marketplace");
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-green-100 via-white to-emerald-200 py-12 px-4 overflow-hidden">

      {/* Floating background circles */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-green-300 rounded-full blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-emerald-400 rounded-full blur-3xl opacity-20 animate-pulse"></div>

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative max-w-3xl mx-auto backdrop-blur-xl bg-white/70 rounded-[40px] shadow-2xl border border-white p-10"
      >
        <motion.h1
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-extrabold text-center text-green-700 mb-3"
        >
          🛒 Sell Your Product
        </motion.h1>

        <p className="text-center text-gray-600 text-lg mb-10">
          Turn your recycled creations into business opportunities ♻️✨
        </p>

        {/* Upload Image */}
        <motion.div whileHover={{ scale: 1.02 }}>
          <input
            type="file"
            accept="image/*"
            onChange={handleImage}
            className="w-full border-2 border-dashed border-green-400 rounded-2xl p-5 mb-6 bg-white"
          />
        </motion.div>

        {image && (
          <motion.img
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            src={image}
            alt="Preview"
            className="w-full h-80 object-cover rounded-3xl mb-6 shadow-lg"
          />
        )}

        <motion.input
          whileFocus={{ scale: 1.02 }}
          type="text"
          placeholder="🌱 Product Name"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
          className="w-full border rounded-2xl p-4 mb-4 outline-none focus:ring-4 focus:ring-green-300"
        />

        <motion.textarea
          whileFocus={{ scale: 1.02 }}
          placeholder="📝 Product Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full border rounded-2xl p-4 mb-4 h-32 outline-none focus:ring-4 focus:ring-green-300"
        />

        <motion.input
          whileFocus={{ scale: 1.02 }}
          type="number"
          placeholder="💰 Price (₹)"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="w-full border rounded-2xl p-4 mb-4 outline-none focus:ring-4 focus:ring-green-300"
        />

        <motion.input
          whileFocus={{ scale: 1.02 }}
          type="text"
          placeholder="👤 Seller Name"
          value={sellerName}
          onChange={(e) => setSellerName(e.target.value)}
          className="w-full border rounded-2xl p-4 mb-8 outline-none focus:ring-4 focus:ring-green-300"
        />

        <motion.button
          whileHover={{
            scale: 1.05,
            boxShadow: "0px 0px 30px rgba(34,197,94,0.5)"
          }}
          whileTap={{ scale: 0.95 }}
          onClick={handleSubmit}
          disabled={loading}
          className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-5 rounded-2xl font-bold text-xl shadow-xl"
        >
          {loading
            ? "Uploading..."
            : "🚀 List Product in Marketplace"}
        </motion.button>
      </motion.div>
    </main>
  );
}