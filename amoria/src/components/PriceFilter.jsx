"use client";

export default function PriceFilter({
  selectedPrice,
  setSelectedPrice,
}) {
  const options = [
    "All",
    "Under ₹500",
    "₹500 - ₹1000",
    "Above ₹1000",
  ];

  return (
    <div className="flex flex-wrap justify-center gap-3 mb-8">

      {options.map((price) => (
        <button
          key={price}
          onClick={() => setSelectedPrice(price)}
          className={`px-5 py-2 rounded-full border transition ${
            selectedPrice === price
              ? "bg-purple-700 text-white border-purple-700"
              : "bg-white hover:bg-purple-100"
          }`}
        >
          {price}
        </button>
      ))}

    </div>
  );
}