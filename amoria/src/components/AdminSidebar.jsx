"use client";

import Link from "next/link";
import {
  FaTachometerAlt,
  FaBoxOpen,
  FaShoppingCart,
  FaUsers,
  FaCog,
} from "react-icons/fa";

export default function AdminSidebar() {
  const menu = [
    {
      name: "Dashboard",
      href: "/admin",
      icon: <FaTachometerAlt />,
    },
    {
      name: "Products",
      href: "/admin/products",
      icon: <FaBoxOpen />,
    },
    {
      name: "Orders",
      href: "/admin/orders",
      icon: <FaShoppingCart />,
    },
    {
      name: "Customers",
      href: "/admin/customers",
      icon: <FaUsers />,
    },
    {
      name: "Settings",
      href: "/admin/settings",
      icon: <FaCog />,
    },
  ];

  return (
    <aside className="w-72 min-h-screen bg-purple-700 text-white p-6">

      <h1 className="text-3xl font-bold mb-10">
        AMORIA
      </h1>

      <nav className="space-y-3">

        {menu.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-purple-600 transition"
          >
            <span className="text-xl">
              {item.icon}
            </span>

            <span className="font-medium">
              {item.name}
            </span>
          </Link>
        ))}

      </nav>

    </aside>
  );
}