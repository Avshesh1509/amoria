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
    <section className="py-10 sm:py-12 lg:py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Heading */}

        <p
          className="
            text-center
            text-gray-500
            uppercase
            tracking-[0.2em]
            sm:tracking-widest

            text-[10px]
            sm:text-xs
            lg:text-sm

            mb-6
            sm:mb-8
            lg:mb-10
          "
        >
          Trusted By Resin Lovers
        </p>

        {/* Brands */}

        <div
          className="
            grid
            grid-cols-2
            sm:grid-cols-3
            lg:grid-cols-6

            gap-3
            sm:gap-4
            lg:gap-6
          "
        >

          {brands.map((brand, index) => (
            <div
              key={index}
              className="
                bg-white

                rounded-xl
                sm:rounded-2xl

                shadow-sm
                hover:shadow-lg

                transition-all
                duration-300

                px-3
                py-4

                sm:px-4
                sm:py-5

                lg:p-6

                text-center

                hover:-translate-y-1
              "
            >

              <h3
                className="
                  font-bold
                  text-gray-700

                  text-xs
                  sm:text-sm
                  lg:text-base

                  whitespace-nowrap
                "
              >
                {brand}
              </h3>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}