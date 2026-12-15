"use client";

import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/contact";

export default function WhatsAppFloat() {
  return (
    <a
      href={getWhatsAppUrl(
        "Hola, estoy visitando la página de AREM Technologies y me gustaría recibir información."
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold p-3.5 sm:px-5 sm:py-3.5 shadow-xl shadow-black/25 transition-all duration-300 hover:-translate-y-1"
    >
      <MessageCircle className="w-5 h-5 fill-current" />
      <span className="hidden sm:inline text-sm">WhatsApp</span>
    </a>
  );
}
