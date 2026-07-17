import Link from "next/link";

const collections = [
  {
    title: "Wall Clocks",
    image: "/collections/clocks.jpg",
    category: "Wall Clocks",
  },
  {
    title: "Photo Frames",
    image: "/collections/frames.jpg",
    category: "Photo Frames",
  },
  {
    title: "Resin Trays",
    image: "/collections/trays.jpg",
    category: "Resin Trays",
  },
  {
    title: "Custom Gifts",
    image: "/collections/gifts.jpg",
    category: "Custom Gifts",
  },
];

export default function FeaturedCollections() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center text-purple-700 mb-4">
          Featured Collections
        </h2>

        <p className="text-center text-gray-500 mb-14">
          Explore our most loved handmade resin collections.
        </p>

        <div className="grid md:grid-cols-4 gap-8">

          {collections.map((item, index) => (
            <Link
              key={index}
              href={`/products?category=${encodeURIComponent(item.category)}`}
              className="group"
            >
              <div className="overflow-hidden rounded-3xl shadow-lg bg-white hover:shadow-2xl transition">

                <img
                  src={item.image}
                  alt={item.title}
                  className="h-64 w-full object-cover group-hover:scale-110 transition duration-500"
                />

                <div className="p-6">

                  <h3 className="text-2xl font-bold">
                    {item.title}
                  </h3>

                  <p className="text-purple-700 mt-3 font-semibold">
                    View Collection →
                  </p>

                </div>

              </div>
            </Link>
          ))}

        </div>

      </div>
    </section>
  );
}