export default function Testimonials() {
  const reviews = [
    {
      id: 1,
      name: "Priya Sharma",
      image: "👩",
      review:
        "Absolutely loved the resin tray. The quality is amazing and delivery was very fast.",
      rating: 5,
    },
    {
      id: 2,
      name: "Rahul Verma",
      image: "👨",
      review:
        "Beautiful craftsmanship. I ordered a custom keychain and it exceeded my expectations.",
      rating: 5,
    },
    {
      id: 3,
      name: "Anjali Kapoor",
      image: "👩",
      review:
        "Perfect gift for my friend. Packaging was premium and the product looked stunning.",
      rating: 5,
    },
  ];

  return (
    <section className="py-20 bg-purple-50">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">

          <span className="bg-purple-100 text-purple-700 px-4 py-2 rounded-full font-semibold">
            ⭐ Testimonials
          </span>

          <h2 className="text-5xl font-bold mt-6">
            What Our Customers Say
          </h2>

          <p className="text-gray-500 mt-4">
            Trusted by resin art lovers across India.
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {reviews.map((review) => (
            <div
              key={review.id}
              className="bg-white rounded-3xl shadow-lg p-8 hover:-translate-y-2 hover:shadow-2xl transition-all duration-300"
            >
              <div className="text-6xl text-center">
                {review.image}
              </div>

              <h3 className="text-2xl font-bold text-center mt-4">
                {review.name}
              </h3>

              <div className="text-center text-yellow-500 mt-3">
                {"⭐".repeat(review.rating)}
              </div>

              <p className="text-gray-600 mt-6 leading-8 text-center">
                "{review.review}"
              </p>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}