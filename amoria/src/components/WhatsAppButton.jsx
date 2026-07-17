"use client";

import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppButton() {
  const phone = "917087684182"; // <-- Apna WhatsApp number yahan likhna

  const message = encodeURIComponent(
    "Hello! I want to know more about your resin products."
  );

  return (
    <a
      href={`https://wa.me/${phone}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transition hover:scale-110"
    >
      <FaWhatsapp size={32} />
    </a>
  );
}