export default function Brands() {
  const brands = [
    "AMORIA",
    "Handmade",
    "Luxury",
    "Premium",
    "Resin Art",
    "Home Decor",
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <p className="text-center text-gray-500 uppercase tracking-widest mb-10">
          Trusted By Resin Lovers
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">

          {brands.map((brand, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm hover:shadow-lg transition p-6 text-center"
            >
              <h3 className="font-bold text-gray-700">
                {brand}
              </h3>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}