export default function Navbar() {
  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">

        {/* Logo */}
        <h1 className="text-3xl font-bold text-purple-700">
          AMORIA
        </h1>

        {/* Menu */}
        <ul className="flex gap-8 text-lg font-medium">

          <li className="cursor-pointer hover:text-purple-700 transition">
            Home
          </li>

          <li className="cursor-pointer hover:text-purple-700 transition">
            Shop
          </li>

          <li className="cursor-pointer hover:text-purple-700 transition">
            Gallery
          </li>

          <li className="cursor-pointer hover:text-purple-700 transition">
            Contact
          </li>

        </ul>

        {/* Button */}
        <button className="bg-purple-700 text-white px-5 py-2 rounded-lg hover:bg-purple-800 transition">
          Login
        </button>

      </div>
    </nav>
  );
}