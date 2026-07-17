import Link from "next/link";
import socialLinks from "@/data/socialLinks";
import businessInfo from "@/data/businessInfo";
import {
  FaFacebookF,
  FaInstagram,
  FaPinterestP,
  FaWhatsapp,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-white mt-20">
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-12">

        {/* Brand */}
        <div>
          <h2 className="text-4xl font-bold text-purple-500">
            {businessInfo.brandName}
          </h2>

          <p className="mt-5 text-gray-400 leading-7">
            {businessInfo.description}
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-5">
            Quick Links
          </h3>

          <ul className="space-y-3 text-gray-400">

            <li>
              <Link href="/" className="hover:text-white transition">
                Home
              </Link>
            </li>

            <li>
              <Link href="/products" className="hover:text-white transition">
                Shop
              </Link>
            </li>

            <li>
              <Link href="/gallery" className="hover:text-white transition">
                Gallery
              </Link>
            </li>

            <li>
              <Link href="/contact" className="hover:text-white transition">
                Contact
              </Link>
            </li>

          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-xl font-semibold mb-5">
            Contact
          </h3>

          <div className="space-y-3 text-gray-400">

            <p>📍 {businessInfo.address}</p>

            <a
              href={`tel:${businessInfo.phone}`}
              className="block hover:text-white transition"
            >
              📞 {businessInfo.phone}
            </a>

            <a
              href={`mailto:${businessInfo.email}`}
              className="block hover:text-white transition"
            >
              ✉️ {businessInfo.email}
            </a>

            <p>
              🕒 {businessInfo.workingDays}
            </p>

            <p>
              {businessInfo.workingHours}
            </p>

          </div>
        </div>

        {/* Social */}
        <div>

          <h3 className="text-xl font-semibold mb-5">
            Follow Us
          </h3>

          <div className="flex gap-4">

            <a
              href={socialLinks.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-full bg-blue-600 flex items-center justify-center hover:bg-blue-500 transition"
            >
              <FaFacebookF />
            </a>

            <a
              href={socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-full bg-pink-600 flex items-center justify-center hover:bg-pink-500 transition"
            >
              <FaInstagram />
            </a>

            <a
              href={socialLinks.pinterest}
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-full bg-red-600 flex items-center justify-center hover:bg-red-500 transition"
            >
              <FaPinterestP />
            </a>

            <a
              href={socialLinks.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-full bg-green-600 flex items-center justify-center hover:bg-green-500 transition"
            >
              <FaWhatsapp />
            </a>

          </div>

        </div>

      </div>

      <div className="border-t border-gray-800 py-6 text-center text-gray-500">
        © {new Date().getFullYear()} {businessInfo.brandName}. All Rights Reserved.
      </div>
    </footer>
  );
}