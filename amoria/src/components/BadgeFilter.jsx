"use client";

export default function BadgeFilter({
  selectedBadge,
  setSelectedBadge,
}) {
  const badges = [
    "All",
    "Best Seller",
    "New Arrival",
    "Premium Choice",
  ];

  return (
    <div className="flex flex-wrap justify-center gap-3 mb-8">

      {badges.map((badge) => (
        <button
          key={badge}
          onClick={() => setSelectedBadge(badge)}
          className={`px-5 py-2 rounded-full border transition ${
            selectedBadge === badge
              ? "bg-green-600 text-white border-green-600"
              : "bg-white hover:bg-green-100"
          }`}
        >
          {badge}
        </button>
      ))}

    </div>
  );
}