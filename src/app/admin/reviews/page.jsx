"use client";
import { useState, useEffect } from "react";

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState([]);
  const [replyText, setReplyText] = useState({});
  const [loading, setLoading] = useState({});

  useEffect(() => {
    fetchAllReviews();
  }, []);

  const fetchAllReviews = async () => {
    try {
      // ✅ Cookie auto send হবে, Token দরকার নেই
      const res = await fetch("/api/reviews/all");
      const data = await res.json();
      // console.log("Fetched reviews:", data);
      setReviews(data.data || []);
    } catch (error) {
      console.error("Fetch error:", error);
    }
  };

  const handleReply = async (productId, reviewId) => {
    const message = replyText[reviewId];
    if (!message?.trim()) {
      alert("Reply লিখুন!");
      return;
    }

    // console.log("Sending reply:", { productId, reviewId, message });

    setLoading((prev) => ({ ...prev, [reviewId]: true }));

    try {
      // ✅ Cookie auto send হবে, Token দরকার নেই
      const res = await fetch(`/api/reviews/${productId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ reviewId, message }),
      });

      const result = await res.json();
      // console.log("API Response:", result);

      if (res.ok) {
        alert("Reply দেওয়া হয়েছে!");
        setReplyText((prev) => ({ ...prev, [reviewId]: "" }));
        await fetchAllReviews();
      } else {
        alert("Error: " + (result.error || "Something went wrong"));
      }
    } catch (error) {
      console.error("Reply error:", error);
      alert("Network error! Check console.");
    } finally {
      setLoading((prev) => ({ ...prev, [reviewId]: false }));
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-[#D4AF37] mb-6">সকল Reviews</h1>

      {reviews.length === 0 && (
        <p className="text-[#888888] text-center py-10">কোনো রিভিউ পাওয়া যায়নি।</p>
      )}

      {reviews.map((review) => (
        <div key={review._id} className="bg-[#1A1A1A] border border-[#333333] rounded-xl p-4 mb-4">
          {/* User এর Review */}
          <div className="mb-3">
            <div className="flex items-center justify-between">
              <p className="font-semibold text-[#D4AF37] text-lg">{review.userName}</p>
              <p className="text-yellow-500 text-lg">
                {"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}
              </p>
            </div>
            <p className="text-[#C0C0C0] mt-2 text-sm">{review.comment}</p>
            <p className="text-xs text-[#888888] mt-2">
              {new Date(review.createdAt).toLocaleDateString("bn-BD")}
            </p>
          </div>

          {/* Admin এর আগের Reply থাকলে দেখাবে */}
          {review.adminReply?.message && (
            <div className="bg-green-900/20 border-l-4 border-green-500 p-3 mb-3 rounded-lg">
              <p className="text-sm font-semibold text-green-400">
                ✅ আপনার Reply:
              </p>
              <p className="text-sm text-green-300 mt-1">
                {review.adminReply.message}
              </p>
              <p className="text-xs text-green-500/60 mt-1">
                {new Date(review.adminReply.repliedAt).toLocaleString("bn-BD")}
              </p>
            </div>
          )}

          {/* Reply Box */}
          <div className="flex flex-col sm:flex-row gap-2 mt-3">
            <input
              type="text"
              placeholder="Reply লিখুন..."
              value={replyText[review._id] || ""}
              onChange={(e) =>
                setReplyText((prev) => ({
                  ...prev,
                  [review._id]: e.target.value,
                }))
              }
              className="flex-1 bg-[#242424] border border-[#333333] rounded-lg px-4 py-2.5 text-sm text-[#C0C0C0] focus:border-[#D4AF37] outline-none transition-all placeholder-[#666666]"
              disabled={loading[review._id]}
            />
            <button
              onClick={() => handleReply(review.productId?._id || review.productId, review._id)}
              disabled={loading[review._id]}
              className="bg-[#D4AF37] text-[#0A0A0A] px-6 py-2.5 rounded-lg text-sm font-bold hover:bg-[#F4D03F] transition-all disabled:opacity-50 whitespace-nowrap"
            >
              {loading[review._id] ? "Sending..." : "Reply"}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}