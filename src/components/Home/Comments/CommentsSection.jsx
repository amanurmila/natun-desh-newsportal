"use client";

import { useSession } from "next-auth/react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { FaHeart } from "react-icons/fa";

export default function CommentsSection({ newsId, initialComments }) {
  const { data: session } = useSession();
  const router = useRouter();

  const [comments, setComments] = useState(initialComments);
  const [commentText, setCommentText] = useState("");
  const [loading, setLoading] = useState(false);
  const [loveCounts, setLoveCounts] = useState({});
  const [userLoved, setUserLoved] = useState({});

  // fetch count for each comment
  useEffect(() => {
    const fetchCounts = async () => {
      const counts = {};
      for (const c of comments) {
        const res = await fetch(`/api/comment-reactions?commentId=${c._id}`);
        const data = await res.json();
        counts[c._id] = data.count;
      }
      setLoveCounts(counts);
    };
    fetchCounts();
  }, [comments]);

  const handleSubmit = async () => {
    if (!session) {
      router.push("/auth/login");
      return;
    }

    if (!commentText.trim()) return;

    setLoading(true);
    const res = await fetch("/api/comments", {
      method: "POST",
      body: JSON.stringify({ newsId, content: commentText }),
      headers: { "Content-Type": "application/json" },
    });

    const data = await res.json();
    if (data.success) {
      setComments([
        {
          _id: data.commentId,
          content: commentText,
          userName: session.user.name,
          createdAt: new Date().toISOString(),
        },
        ...comments,
      ]);
      setCommentText("");
    }
    setLoading(false);
  };

  // toggle love reaction
  const handleLove = async (commentId) => {
    if (!session) {
      router.push("/auth/login");
      return;
    }

    const res = await fetch("/api/comment-reactions", {
      method: "POST",
      body: JSON.stringify({ commentId }),
      headers: { "Content-Type": "application/json" },
    });

    const data = await res.json();
    if (data.success) {
      setLoveCounts((prev) => ({
        ...prev,
        [commentId]: data.loved
          ? (prev[commentId] || 0) + 1
          : (prev[commentId] || 0) - 1,
      }));
      setUserLoved((prev) => ({ ...prev, [commentId]: data.loved }));
    }
  };

  return (
    <div className="mt-10">
      <h3 className="text-xl font-semibold mb-3">মন্তব্য করুন</h3>

      {/* Comment input */}
      <div className="mb-6">
        <Textarea
          rows={3}
          placeholder="আপনার মন্তব্য লিখুন..."
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
        />
        <Button onClick={handleSubmit} disabled={loading} className="mt-2">
          {loading ? "প্রসেস হচ্ছে..." : "মন্তব্য পোস্ট করুন"}
        </Button>
      </div>

      {/* Comment list */}
      <div className="space-y-4">
        {comments.map((comment) => (
          <div
            key={comment._id}
            className="p-4 border rounded-lg shadow-sm bg-white dark:bg-gray-900"
          >
            <div className="font-medium mb-1">{comment.userName}</div>
            <div className="text-gray-800 dark:text-gray-200 mb-2">
              {comment.content}
            </div>

            {/* ❤️ Love button */}
            <button
              onClick={() => handleLove(comment._id)}
              className="flex items-center space-x-1 text-gray-600 dark:text-gray-300"
            >
              <FaHeart
                className={`cursor-pointer ${
                  userLoved[comment._id] ? "text-red-500" : "text-gray-400"
                }`}
              />
              <span>{loveCounts[comment._id] || 0}</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
