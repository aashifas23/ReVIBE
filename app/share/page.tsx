"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function SharePage() {
  const router = useRouter();

  const [productName, setProductName] = useState("");
  const [description, setDescription] = useState("");
  const [wasteMaterial, setWasteMaterial] = useState("");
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
      !wasteMaterial ||
      !image
    ) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);

    const { error } = await supabase
      .from("posts")
      .insert([
        {
          product_name: productName,
          description: description,
          waste_material: wasteMaterial,
          image_url: image,
          likes: 0,
        },
      ]);

    setLoading(false);

    if (error) {
      console.log(error);
      alert("Failed to upload post");
      return;
    }

    alert("🎉 Post uploaded successfully!");

    router.push("/community");
  };

  return (
    <main className="min-h-screen bg-green-50 py-10 px-4">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-3xl shadow-xl">

        <h1 className="text-4xl font-bold text-center text-green-700 mb-8">
          Share Your Creation ♻️
        </h1>

        <input
          type="file"
          accept="image/*"
          onChange={handleImage}
          className="w-full border p-3 rounded-xl mb-4"
        />

        <input
          type="text"
          placeholder="Product Name"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
          className="w-full border p-3 rounded-xl mb-4"
        />

        <input
          type="text"
          placeholder="Waste Material Used"
          value={wasteMaterial}
          onChange={(e) => setWasteMaterial(e.target.value)}
          className="w-full border p-3 rounded-xl mb-4"
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full border p-3 rounded-xl mb-4 h-32"
        />

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full bg-green-600 text-white py-3 rounded-xl font-bold"
        >
          {loading ? "Uploading..." : "🚀 Share Post"}
        </button>

      </div>
    </main>
  );
}