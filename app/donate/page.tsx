"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "@/lib/supabase";

export default function DonatePage() {
  const [itemName, setItemName] = useState("");
  const [description, setDescription] = useState("");
  const [donorName, setDonorName] = useState("");
  const [location, setLocation] = useState("");
  const [contact, setContact] = useState("");
  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(false);
  const [showCertificate, setShowCertificate] = useState(false);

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

  const handleDonate = async () => {
    if (
      !itemName ||
      !description ||
      !donorName ||
      !location ||
      !contact ||
      !image
    ) {
      alert("Please fill all fields.");
      return;
    }

    setLoading(true);

    const { error } = await supabase
      .from("donations")
      .insert([
        {
          item_name: itemName,
          description,
          image_url: image,
          donor_name: donorName,
          location,
          contact,
          status: "Available",
        },
      ]);

    setLoading(false);

    if (error) {
      console.log(error);
      alert(error.message);
      return;
    }

    setShowCertificate(true);

    setItemName("");
    setDescription("");
    setDonorName("");
    setLocation("");
    setContact("");
    setImage("");
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-100 py-10 px-4 overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-green-300 opacity-20 blur-3xl rounded-full animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-emerald-400 opacity-20 blur-3xl rounded-full animate-pulse"></div>

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative max-w-3xl mx-auto bg-white/80 backdrop-blur-xl shadow-2xl rounded-[40px] p-10 border border-white"
      >
        <motion.h1
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          className="text-5xl font-bold text-center text-green-700 mb-4"
        >
          🎁 Donation Hub
        </motion.h1>

        <p className="text-center text-gray-600 text-lg mb-10">
          Give unused items a second life and help someone in need ♻️
        </p>

        <input
          type="file"
          accept="image/*"
          onChange={handleImage}
          className="w-full border-2 border-dashed border-green-300 p-5 rounded-2xl mb-5"
        />

        {image && (
          <motion.img
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            src={image}
            className="w-full h-80 object-cover rounded-3xl mb-6 shadow-lg"
          />
        )}

        <input
          type="text"
          placeholder="📦 Item Name"
          value={itemName}
          onChange={(e) => setItemName(e.target.value)}
          className="w-full p-4 rounded-2xl border mb-4"
        />

        <textarea
          placeholder="📝 Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full p-4 rounded-2xl border mb-4 h-32"
        />

        <input
          type="text"
          placeholder="👤 Donor Name"
          value={donorName}
          onChange={(e) => setDonorName(e.target.value)}
          className="w-full p-4 rounded-2xl border mb-4"
        />

        <input
          type="text"
          placeholder="📍 Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="w-full p-4 rounded-2xl border mb-4"
        />

        <input
          type="text"
          placeholder="📞 Contact Number"
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          className="w-full p-4 rounded-2xl border mb-8"
        />

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          onClick={handleDonate}
          disabled={loading}
          className="w-full py-5 rounded-2xl text-xl font-bold text-white bg-gradient-to-r from-green-500 to-emerald-600 shadow-xl"
        >
          {loading ? "Processing..." : "🎁 Donate Item"}
        </motion.button>
      </motion.div>

      {/* Certificate Popup */}
      <AnimatePresence>
        {showCertificate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 flex justify-center items-center z-50"
          >
            <motion.div
              initial={{ scale: 0.7, y: 100 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.7 }}
              transition={{ type: "spring", stiffness: 120 }}
              className="bg-white rounded-[40px] p-10 max-w-lg mx-4 text-center shadow-2xl"
            >
              <div className="text-8xl mb-5">
                🏆
              </div>

              <h2 className="text-4xl font-bold text-green-700 mb-4">
                Certificate Generated!
              </h2>

              <p className="text-gray-600 text-lg mb-6">
                Thank you for contributing towards sustainability and helping create a circular economy.
              </p>

              <div className="bg-green-50 rounded-2xl p-5 mb-6">
                <p className="font-semibold text-green-700">
                  🌱 Certificate of Appreciation
                </p>

                <p className="mt-2 text-gray-700">
                  Presented to
                </p>

                <h3 className="text-2xl font-bold text-green-700 mt-2">
                  {donorName || "Donor"}
                </h3>

                <p className="mt-3 text-gray-600">
                  For donating
                </p>

                <h4 className="text-xl font-semibold mt-2">
                  {itemName || "Donation Item"}
                </h4>
              </div>

              <div className="flex gap-4">
                <button
                  className="flex-1 py-3 rounded-xl bg-green-600 text-white font-bold"
                >
                  📄 Download Certificate
                </button>

                <button
                  onClick={() => setShowCertificate(false)}
                  className="flex-1 py-3 rounded-xl bg-gray-200 font-bold"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
}