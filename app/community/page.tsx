"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { supabase } from "@/lib/supabase";

interface Post {
  id: number;
  product_name: string;
  description: string;
  image_url: string;
  waste_material: string;
  likes: number;
}

export default function CommunityPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchPosts = async () => {
    const { data } = await supabase
      .from("posts")
      .select("*")
      .order("created_at", { ascending: false });

    if (data) {
      setPosts(data);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleLike = async (
    id: number,
    currentLikes: number
  ) => {
    await supabase
      .from("posts")
      .update({
        likes: currentLikes + 1,
      })
      .eq("id", id);

    fetchPosts();
  };

  const handleDelete = async (id: number) => {
    const confirmDelete = confirm(
      "Delete this post?"
    );

    if (!confirmDelete) return;

    await supabase
      .from("posts")
      .delete()
      .eq("id", id);

    fetchPosts();
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-100 py-10 px-4">
      <div className="max-w-5xl mx-auto">

        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold text-center text-green-700 mb-3"
        >
          🌍 ReVIBE Community
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center text-gray-600 mb-8"
        >
          Share your creations and inspire others ♻️
        </motion.p>

        <div className="flex justify-center mb-10">
          <Link href="/share">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-full font-bold shadow-xl"
            >
              ➕ Create Post
            </motion.button>
          </Link>
        </div>

        {loading ? (
          <div className="text-center text-xl">
            Loading posts...
          </div>
        ) : posts.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl shadow-xl p-16 text-center"
          >
            <div className="text-7xl mb-4">
              📸
            </div>

            <h2 className="text-4xl font-bold text-gray-700 mb-3">
              No posts yet
            </h2>

            <p className="text-gray-500 mb-6">
              Be the first one to share your creation!
            </p>

            <Link href="/share">
              <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-full font-bold">
                Share First Post
              </button>
            </Link>
          </motion.div>
        ) : (
          <div className="grid gap-8">
            {posts.map((post, index) => (
              <motion.div
                key={post.id}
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
                className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition"
              >
                <img
                  src={post.image_url}
                  alt={post.product_name}
                  className="w-full h-96 object-cover"
                />

                <div className="p-6">
                  <h2 className="text-3xl font-bold text-green-700 mb-2">
                    {post.product_name}
                  </h2>

                  <p className="text-gray-600 mb-4">
                    {post.description}
                  </p>

                  <p className="text-gray-700 mb-5">
                    ♻️ Waste Material:
                    {" "}
                    {post.waste_material}
                  </p>

                  <div className="flex gap-4">
                    <button
                      onClick={() =>
                        handleLike(
                          post.id,
                          post.likes || 0
                        )
                      }
                      className="bg-pink-500 hover:bg-pink-600 text-white px-5 py-3 rounded-xl"
                    >
                      ❤️ {post.likes || 0}
                    </button>

                    <button
                      onClick={() =>
                        handleDelete(post.id)
                      }
                      className="bg-red-500 hover:bg-red-600 text-white px-5 py-3 rounded-xl"
                    >
                      🗑 Delete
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