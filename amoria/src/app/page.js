export default function Home() {
  return (
    <div className="min-h-screen bg-purple-50">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-10 py-5 bg-white shadow-md">
        <h1 className="text-3xl font-bold text-purple-700">
          Amoria
        </h1>

        <ul className="flex gap-8 text-lg">
          <li className="hover:text-purple-700 cursor-pointer">Home</li>
          <li className="hover:text-purple-700 cursor-pointer">Shop</li>
          <li className="hover:text-purple-700 cursor-pointer">Gallery</li>
          <li className="hover:text-purple-700 cursor-pointer">Contact</li>
        </ul>

        <button className="bg-purple-700 text-white px-5 py-2 rounded-lg">
          Login
        </button>
      </nav>

      {/* Hero */}
      <section className="max-w-7xl mx-auto flex items-center justify-between px-10 py-20">

        {/* Left */}
        <div className="max-w-xl">
          <h2 className="text-6xl font-bold text-purple-700 leading-tight">
            Luxury Resin Art
          </h2>

          <p className="mt-6 text-gray-600 text-lg">
            Beautiful handmade resin art crafted with love.
            Make your home unique with premium resin creations.
          </p>

          <button className="mt-8 bg-purple-700 text-white px-8 py-3 rounded-lg hover:bg-purple-900">
            Shop Now
          </button>
        </div>

        {/* Right */}
        <img
          src="https://image.slidesdocs.com/responsive-images/background/ethereal-reflections-on-a-stunning-epoxy-resin-abstract-surface-in-3d-powerpoint-background_5571f25681__960_540.jpg"
          alt="Resin Art"
          className="w-[500px] rounded-3xl shadow-2xl"
        />

      </section>

    </div>
  );
}