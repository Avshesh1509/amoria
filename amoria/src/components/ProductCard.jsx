import Image from "next/image";
import Link from "next/link";

export default function ProductCard({
  id,
  image,
  name,
  description,
  category,
  price,
  rating,
}) {
  return (
    <div className="bg-white rounded-3xl shadow-lg overflow-hidden flex flex-col hover:shadow-2xl hover:-translate-y-2 hover:scale-[1.02] transition duration-300">

      {/* Top Bar */}
      <div className="flex justify-between items-center px-5 pt-5">
        <span className="text-red-500 text-2xl cursor-pointer">
          ❤️
        </span>

        <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-semibold">
          ⭐ {rating}
        </span>
      </div>

      {/* Product Image */}
      <Image
        src={image}
        alt={name}
        width={500}
        height={500}
        className="w-full h-64 object-cover p-5 rounded-3xl"
      />

      {/* Product Details */}
      <div className="flex flex-col flex-1 px-5 pb-5">

        <h3 className="text-2xl font-bold">
          {name}
        </h3>

        <span className="inline-block w-fit mt-2 bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm">
          {category}
        </span>

        <p className="text-gray-600 mt-3 flex-1">
          {description}
        </p>

        <div className="flex justify-between items-center mt-5">
          <span className="text-3xl font-bold text-purple-700">
            {price}
          </span>

          <span className="text-yellow-500 font-semibold">
            ⭐ {rating}
          </span>
        </div>

        <Link href={`/products/${id}`}>
          <button className="w-full mt-5 bg-gradient-to-r from-purple-600 to-pink-500 text-white py-3 rounded-xl font-semibold hover:scale-105 transition duration-300">
            View Details
          </button>
        </Link>

      </div>
    </div>
  );
}