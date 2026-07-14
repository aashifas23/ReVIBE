"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { supabase } from "@/lib/supabase";

interface Donation {
  id: number;
  item_name: string;
  description: string;
  image_url: string;
  donor_name: string;
  location: string;
  contact: string;
  status: string;
}

export default function DonationHubPage() {
  const [donations, setDonations] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchDonations = async () => {
    const { data, error } = await supabase
      .from("donations")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) {
      setDonations(data);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchDonations();

    const channel = supabase
      .channel("donations-channel")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "donations",
        },
        () => {
          fetchDonations();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-50 via-green-50 to-emerald-100 py-10 px-4 overflow-hidden">

      {/* Floating background blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-pink-300 rounded-full blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-green-300 rounded-full blur-3xl opacity-20 animate-pulse"></div>

      <div className="max-w-7xl mx-auto">

        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl font-extrabold text-center mb-4"
        >
          🎁 Donation Hub
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center text-gray-600 text-xl mb-12"
        >
          Share kindness, spread happiness, save the planet 🌍💚
        </motion.p>

        {loading ? (
          <div className="text-center text-2xl">
            Loading donations...
          </div>
        ) : donations.length === 0 ? (
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            className="bg-white/70 backdrop-blur-xl rounded-[40px] shadow-2xl p-16 text-center"
          >
            <div className="text-8xl mb-5">
              🎁
            </div>

            <h2 className="text-4xl font-bold text-gray-700 mb-4">
              No Donations Yet
            </h2>

            <p className="text-gray-500 text-lg">
              Be the first one to make someone's day brighter 💕
            </p>
          </motion.div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {donations.map((donation, index) => (
              <motion.div
                key={donation.id}
                initial={{
                  opacity: 0,
                  y: 50,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: index * 0.1,
                }}
                whileHover={{
                  y: -10,
                  scale: 1.03,
                }}
                className="bg-white/70 backdrop-blur-xl rounded-[35px] overflow-hidden shadow-2xl border border-white"
              >
                <img
                  src={donation.image_url}
                  alt={donation.item_name}
                  className="w-full h-72 object-cover"
                />

                <div className="p-6">

                  <h2 className="text-3xl font-bold text-green-700 mb-3">
                    {donation.item_name}
                  </h2>

                  <p className="text-gray-600 mb-5">
                    {donation.description}
                  </p>

                  <div className="space-y-2 text-gray-700">

                    <p>
                      👤 <b>Donor:</b> {donation.donor_name}
                    </p>

                    <p>
                      📍 <b>Location:</b> {donation.location}
                    </p>

                    <p>
                      📞 <b>Contact:</b> {donation.contact}
                    </p>

                    <p>
                      🌱 <b>Status:</b>{" "}
                      <span className="text-green-600 font-bold">
                        {donation.status}
                      </span>
                    </p>

                  </div>

                  <div className="flex gap-3 mt-6">

                    <button
                      className="flex-1 bg-pink-500 hover:bg-pink-600 text-white py-3 rounded-2xl font-bold transition"
                    >
                      ❤️ Interested
                    </button>

                    <button
                      className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 rounded-2xl font-bold transition"
                    >
                      📞 Contact
                    </button>

                  </div>

                </div>
              </motion.div>
            ))}
          </div>
        )}

      </div>
    </main>
  );
}