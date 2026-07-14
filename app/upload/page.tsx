"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function UploadPage() {
  const router = useRouter();

  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn");

    if (!loggedIn) {
      alert("Please login first to upload waste images.");
      router.push("/login");
    }
  }, [router]);

  const handleImageUpload = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      const imageUrl = reader.result as string;
      setImage(imageUrl);

      // Save image for analysis page
      localStorage.setItem("uploadedImage", imageUrl);
    };

    reader.readAsDataURL(file);
  };

  const handleAnalyze = () => {
    if (!image) {
      alert("Please upload an image first.");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      router.push("/analysis");
    }, 1500);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-100 py-12 px-4">
      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-xl p-8">

        <h1 className="text-4xl font-bold text-center text-green-700 mb-3">
          Upload Waste Material ♻️
        </h1>

        <p className="text-center text-gray-600 mb-8">
          Upload an image and let ReVIBE analyze it.
        </p>

        <input
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="w-full border rounded-2xl p-4 mb-6"
        />

        {image && (
          <div className="mb-6">
            <img
              src={image}
              alt="Uploaded Waste"
              className="w-full h-96 object-cover rounded-2xl shadow-md"
            />
          </div>
        )}

        <button
          onClick={handleAnalyze}
          disabled={loading}
          className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-2xl font-bold text-lg transition"
        >
          {loading
            ? "Analyzing Waste..."
            : "Analyze with AI 🔍"}
        </button>

      </div>
    </main>
  );
}