export default function Stats() {
  const features = [
    {
      icon: "🚚",
      title: "Free Shipping",
      subtitle: "On Eligible Orders",
    },
    {
      icon: "🔒",
      title: "Secure Payment",
      subtitle: "100% Safe Checkout",
    },
    {
      icon: "🎨",
      title: "Handmade Resin Art",
      subtitle: "Crafted with Love",
    },
    {
      icon: "💝",
      title: "Custom Orders",
      subtitle: "Made Just for You",
    },
  ];

  return (
    <section className="bg-gradient-to-r from-purple-700 to-pink-600 py-16">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          {features.map((item, index) => (

            <div
              key={index}
              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 text-center text-white hover:scale-105 transition duration-300"
            >

              <div className="text-5xl mb-4">
                {item.icon}
              </div>

              <h3 className="text-xl font-bold">
                {item.title}
              </h3>

              <p className="text-white/80 mt-2">
                {item.subtitle}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}