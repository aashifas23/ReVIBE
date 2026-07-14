"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

interface Props {
  postId: number;
}

export default function CommentSection({ postId }: Props) {
  const [comments, setComments] = useState<any[]>([]);
  const [newComment, setNewComment] = useState("");

  useEffect(() => {
    fetchComments();
  }, []);

  async function fetchComments() {
    const { data } = await supabase
      .from("comments")
      .select("*")
      .eq("post_id", postId)
      .order("created_at", { ascending: true });

    setComments(data || []);
  }

  async function addComment() {
    if (!newComment.trim()) return;

    await supabase.from("comments").insert([
      {
        post_id: postId,
        user_name: "Anonymous User",
        comment: newComment,
      },
    ]);

    setNewComment("");
    fetchComments();
  }

  return (
    <div className="mt-4">
      <div className="space-y-2 mb-3">
        {comments.map((comment) => (
          <div
            key={comment.id}
            className="bg-gray-100 rounded-lg p-2"
          >
            <strong>{comment.user_name}</strong>: {comment.comment}
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Write a comment..."
          className="flex-1 border rounded-lg px-3 py-2"
        />

        <button
          onClick={addComment}
          className="bg-green-600 text-white px-4 rounded-lg"
        >
          Post
        </button>
      </div>
    </div>
  );
}