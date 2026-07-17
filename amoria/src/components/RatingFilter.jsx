"use client";

export default function RatingFilter({
  selectedRating,
  setSelectedRating,
}) {
  const ratings = ["All", "4★ & Above", "3★ & Above"];

  return (
    <div className="flex flex-wrap justify-center gap-3 mb-8">

      {ratings.map((rating) => (
        <button
          key={rating}
          onClick={() => setSelectedRating(rating)}
          className={`px-5 py-2 rounded-full border transition ${
            selectedRating === rating
              ? "bg-yellow-500 text-white border-yellow-500"
              : "bg-white hover:bg-yellow-100"
          }`}
        >
          {rating}
        </button>
      ))}

    </div>
  );
}