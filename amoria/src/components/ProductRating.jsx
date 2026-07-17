"use client";

import { useEffect, useState } from "react";

export default function ProductRating({ productId }) {
  const [average, setAverage] = useState(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const allReviews =
      JSON.parse(localStorage.getItem("productReviews")) || {};

    const reviews = allReviews[productId] || [];

    if (reviews.length === 0) {
      setAverage(0);
      setCount(0);
      return;
    }

    const total = reviews.reduce(
      (sum, review) => sum + review.rating,
      0
    );

    setAverage((total / reviews.length).toFixed(1));
    setCount(reviews.length);
  }, [productId]);

  if (count === 0) {
    return (
      <p className="text-gray-500 font-medium">
        No Reviews Yet
      </p>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <span className="text-yellow-500 font-bold">
        ⭐ {average}
      </span>

      <span className="text-gray-500">
        ({count} Review{count > 1 ? "s" : ""})
      </span>
    </div>
  );
}