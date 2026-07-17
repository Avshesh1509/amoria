"use client";

export default function GalleryFilter({
  categories,
  selected,
  setSelected,
}) {
  return (
    <div className="flex flex-wrap justify-center gap-4 mb-12">

      {categories.map((category) => (
        <button
          key={category}
          onClick={() => setSelected(category)}
          className={`px-6 py-3 rounded-full font-semibold transition ${
            selected === category
              ? "bg-purple-700 text-white"
              : "bg-gray-200 hover:bg-purple-100"
          }`}
        >
          {category}
        </button>
      ))}

    </div>
  );
}