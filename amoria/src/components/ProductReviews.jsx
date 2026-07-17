"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import toast from "react-hot-toast";

export default function ProductReviews({ productId }) {
  const { user } = useAuth();

  const [reviews, setReviews] = useState([]);
  const [canReview, setCanReview] = useState(false);

  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  useEffect(() => {
    const allReviews =
      JSON.parse(localStorage.getItem("productReviews")) || {};

    setReviews(allReviews[productId] || []);

    if (!user) {
      setCanReview(false);
      return;
    }

    const orders =
      JSON.parse(localStorage.getItem("orders")) || [];

    const purchased = orders.some(
      (order) =>
        order.userEmail === user.email &&
        order.items.some((item) => item.id === productId)
    );

    const alreadyReviewed =
      (allReviews[productId] || []).some(
        (review) => review.userEmail === user.email
      );

    setCanReview(purchased && !alreadyReviewed);
  }, [productId, user]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !comment.trim()) {
      toast.error("Please fill all fields.");
      return;
    }

    const newReview = {
      id: Date.now(),
      userEmail: user.email,
      name,
      rating,
      comment,
      verified: true,
      date: new Date().toLocaleDateString(),
    };

    const allReviews =
      JSON.parse(localStorage.getItem("productReviews")) || {};

    const updatedReviews = [
      ...(allReviews[productId] || []),
      newReview,
    ];

    allReviews[productId] = updatedReviews;

    localStorage.setItem(
      "productReviews",
      JSON.stringify(allReviews)
    );

    setReviews(updatedReviews);

    setCanReview(false);

    setName("");
    setComment("");
    setRating(5);

    toast.success("Review submitted successfully 🎉");
  };

  return (
    <section className="mt-20">

      <div className="border-t pt-12">

        <h2 className="text-4xl font-bold mb-10">
          Customer Reviews
        </h2>

        {canReview ? (

          <form
            onSubmit={handleSubmit}
            className="bg-gray-50 rounded-2xl p-8 mb-12"
          >

            <h3 className="text-2xl font-bold mb-6">
              Write a Review
            </h3>

            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border rounded-xl px-4 py-3 mb-5"
            />

            <select
              value={rating}
              onChange={(e) =>
                setRating(Number(e.target.value))
              }
              className="w-full border rounded-xl px-4 py-3 mb-5"
            >
              <option value={5}>⭐⭐⭐⭐⭐</option>
              <option value={4}>⭐⭐⭐⭐</option>
              <option value={3}>⭐⭐⭐</option>
              <option value={2}>⭐⭐</option>
              <option value={1}>⭐</option>
            </select>

            <textarea
              rows={5}
              placeholder="Write your review..."
              value={comment}
              onChange={(e) =>
                setComment(e.target.value)
              }
              className="w-full border rounded-xl px-4 py-3 mb-5"
            />

            <button
              type="submit"
              className="bg-purple-700 text-white px-8 py-3 rounded-xl hover:bg-purple-800"
            >
              Submit Review
            </button>

          </form>

        ) : (

          <div className="bg-yellow-50 border border-yellow-300 rounded-2xl p-6 mb-10">

            <p className="font-semibold text-yellow-700">
              Only customers who purchased this product can write a review.
            </p>

          </div>

        )}

        {reviews.length === 0 ? (

          <div className="text-center py-10 border rounded-2xl">

            <h3 className="text-2xl font-bold">
              No Reviews Yet
            </h3>

          </div>

        ) : (

          <div className="space-y-6">

            {reviews.map((review) => (

              <div
                key={review.id}
                className="border rounded-2xl p-6"
              >

                <div className="flex justify-between items-center">

                  <div>

                    <h3 className="font-bold text-xl">
                      {review.name}
                    </h3>

                    {review.verified && (
                      <span className="text-green-600 text-sm font-semibold">
                        ✔ Verified Purchase
                      </span>
                    )}

                  </div>

                  <span className="text-gray-500">
                    {review.date}
                  </span>

                </div>

                <div className="mt-2 text-yellow-500">
                  {"⭐".repeat(review.rating)}
                </div>

                <p className="mt-4 text-gray-600">
                  {review.comment}
                </p>

              </div>

            ))}

          </div>

        )}

      </div>

    </section>
  );
}