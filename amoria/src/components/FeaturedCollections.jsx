import Link from "next/link";
import Image from "next/image";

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
    <section className="relative py-12 sm:py-16 lg:py-24 bg-[#faf7f5] overflow-hidden">

      {/* Decorations */}

      <Image
        src="/decorations/flower-top-left.png"
        alt=""
        width={220}
        height={220}
        className="
          absolute
          top-0
          left-0
          w-24
          h-24
          sm:w-40
          sm:h-40
          lg:w-[220px]
          lg:h-[220px]
          opacity-40
          sm:opacity-60
          lg:opacity-70
          pointer-events-none
          select-none
          z-0
        "
      />

      <Image
        src="/decorations/gold-bottom-right.png"
        alt=""
        width={220}
        height={220}
        className="
          absolute
          bottom-0
          right-0
          w-24
          h-24
          sm:w-40
          sm:h-40
          lg:w-[220px]
          lg:h-[220px]
          opacity-40
          sm:opacity-60
          lg:opacity-70
          pointer-events-none
          select-none
          z-0
        "
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">

        {/* ================= HEADING ================= */}

        <div className="text-center mb-8 sm:mb-10 lg:mb-14">

          <span
            className="
              inline-block
              bg-purple-100
              text-purple-700
              px-3
              sm:px-5
              py-1.5
              sm:py-2
              rounded-full
              text-[11px]
              sm:text-sm
              font-semibold
            "
          >
            Handmade Collection
          </span>

          <h2
            className="
              mt-3
              sm:mt-5
              text-2xl
              sm:text-4xl
              lg:text-5xl
              font-extrabold
              text-gray-900
            "
          >
            Featured Collections
          </h2>

          <p
            className="
              mt-3
              sm:mt-5
              text-sm
              sm:text-lg
              text-gray-500
              max-w-2xl
              mx-auto
              leading-6
              sm:leading-8
              px-2
            "
          >
            Explore our premium handcrafted resin art collections designed
            with elegance, creativity and love.
          </p>

        </div>

        {/* ================= COLLECTION GRID ================= */}

        <div
          className="
            grid
            grid-cols-2
            gap-3
            sm:gap-5
            lg:grid-cols-4
            lg:gap-8
          "
        >

          {collections.map((item, index) => (

            <Link
              key={index}
              href={`/products?category=${encodeURIComponent(item.category)}`}
              className="group min-w-0"
            >

              <div
                className="
                  relative
                  overflow-hidden
                  rounded-2xl
                  sm:rounded-[25px]
                  lg:rounded-[30px]

                  bg-white
                  border
                  border-white/70

                  shadow-md
                  sm:shadow-lg

                  hover:shadow-2xl
                  lg:hover:-translate-y-3

                  transition-all
                  duration-500
                "
              >

                {/* ================= IMAGE ================= */}

                <div
                  className="
                    relative
                    h-36
                    sm:h-48
                    lg:h-72
                    overflow-hidden
                  "
                >

                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="
                      (max-width: 640px) 50vw,
                      (max-width: 1024px) 50vw,
                      25vw
                    "
                    className="
                      object-cover
                      group-hover:scale-110
                      transition-transform
                      duration-700
                    "
                  />

                  {/* Gradient */}

                  <div
                    className="
                      absolute
                      inset-0
                      bg-gradient-to-t
                      from-black/40
                      via-transparent
                      to-transparent
                    "
                  />

                  {/* Premium Badge */}

                  <span
                    className="
                      absolute
                      top-2
                      left-2
                      sm:top-4
                      sm:left-4

                      bg-white/90
                      backdrop-blur-md

                      text-purple-700

                      text-[9px]
                      sm:text-xs

                      font-semibold

                      px-2
                      sm:px-3

                      py-1
                      sm:py-2

                      rounded-full
                      shadow
                    "
                  >
                    Premium
                  </span>

                </div>

                {/* ================= CONTENT ================= */}

                <div
                  className="
                    p-3
                    sm:p-5
                    lg:p-6
                  "
                >

                  <h3
                    className="
                      text-sm
                      sm:text-xl
                      lg:text-2xl

                      font-bold
                      text-gray-900

                      line-clamp-1
                    "
                  >
                    {item.title}
                  </h3>

                  <p
                    className="
                      mt-1.5
                      sm:mt-3

                      text-[10px]
                      sm:text-sm

                      text-gray-500

                      leading-4
                      sm:leading-7

                      line-clamp-2
                    "
                  >
                    Discover beautiful handcrafted resin artwork created
                    especially for modern homes and gifting.
                  </p>

                  {/* Bottom */}

                  <div
                    className="
                      mt-3
                      sm:mt-5
                      lg:mt-6

                      flex
                      items-center
                      justify-between
                      gap-2
                    "
                  >

                    <span
                      className="
                        text-purple-700
                        font-semibold

                        text-[10px]
                        sm:text-sm

                        group-hover:translate-x-1
                        sm:group-hover:translate-x-2

                        transition
                        duration-300
                      "
                    >
                      Explore →
                    </span>

                    <div
                      className="
                        flex-shrink-0

                        w-7
                        h-7

                        sm:w-9
                        sm:h-9

                        lg:w-10
                        lg:h-10

                        rounded-full

                        bg-purple-100
                        flex
                        items-center
                        justify-center

                        text-purple-700

                        text-xs
                        sm:text-base

                        group-hover:bg-purple-700
                        group-hover:text-white

                        transition-all
                        duration-300
                      "
                    >
                      →
                    </div>

                  </div>

                </div>

              </div>

            </Link>

          ))}

        </div>

      </div>

    </section>
  );
}