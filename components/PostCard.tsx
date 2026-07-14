"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import CommentSection from "@/components/CommentSection";

interface PostCardProps {
  id: number;
  user: string;
  product: string;
  waste: string;
  image: string;
  description: string;
  initialLikes: number;
}

export default function PostCard({
  id,
  user,
  product,
  waste,
  image,
  description,
  initialLikes,
}: PostCardProps) {
  const [likes, setLikes] = useState(initialLikes);
  const [liked, setLiked] = useState(false);

  const handleLike = async () => {
    const newLikes = liked ? likes - 1 : likes + 1;

    setLikes(newLikes);
    setLiked(!liked);

    await supabase
      .from("posts")
      .update({ likes: newLikes })
      .eq("id", id);
  };

  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Delete this post?"
    );

    if (!confirmDelete) return;

    const { error } = await supabase
      .from("posts")
      .delete()
      .eq("id", id);

    if (error) {
      alert("Failed to delete post");
      return;
    }

    window.location.reload();
  };

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: product,
        text: description,
        url: window.location.href,
      });
    } else {
      alert("Sharing not supported on this device.");
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl overflow-hidden mb-10">

      {/* Image */}
      <img
        src={image}
        alt={product}
        className="w-full h-96 object-cover"
      />

      {/* Content */}
      <div className="p-6">

        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <div>
            <h2 className="text-3xl font-bold text-green-700">
              {product}
            </h2>

            <p className="text-gray-500">
              by @{user}
            </p>
          </div>

          <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full font-semibold">
            ♻️ {waste}
          </span>
        </div>

        {/* Description */}
        <p className="text-gray-700 mb-6">
          {description}
        </p>

        {/* Actions */}
        <div className="flex gap-6 items-center text-lg mb-6">

          <button
            onClick={handleLike}
            className="hover:scale-110 transition"
          >
            {liked ? "❤️" : "🤍"} {likes}
          </button>

          <button>
            💬 Comment
          </button>

          <button onClick={handleShare}>
            📤 Share
          </button>

          <button
            onClick={handleDelete}
            className="text-red-500 font-semibold"
          >
            🗑 Delete
          </button>

        </div>

        {/* Comments */}
        <CommentSection postId={id} />

      </div>
    </div>
  );
}