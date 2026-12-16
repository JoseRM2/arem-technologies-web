"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/contact";

const navLinks = [
  { href: "/#productos", label: "Productos" },
  { href: "/#metodo", label: "Método" },
  { href: "/#soluciones", label: "Soluciones" },
  { href: "/#valores", label: "Valores" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#contacto", label: "Contacto" },
];

export function Navbar({
  hideLinks = false,
  lightSurface = false,
}: {
  hideLinks?: boolean;
  lightSurface?: boolean;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isSolid = scrolled || lightSurface;

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isSolid
          ? "bg-white/95 backdrop-blur-md shadow-sm py-3 md:py-4"
          : "bg-transparent py-3.5 md:py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2.5 sm:gap-3 cursor-pointer hover:opacity-85 transition-opacity"
        >
          <Image
            src={isSolid ? "/arem-symbol-color.png" : "/arem-symbol-white.png"}
            alt="Símbolo AREM Technologies"
            width={40}
            height={40}
            priority
            className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 object-contain shrink-0"
          />
          <div className="flex flex-col items-start justify-center">
            <span
              className={`font-extrabold text-[26px] sm:text-[32px] md:text-[36px] leading-none tracking-tighter ${
                isSolid ? "text-[#131428]" : "text-white"
              }`}
            >
              AREM
            </span>
            <span
              className={`font-bold text-[7.5px] sm:text-[8px] leading-[1] tracking-[0.25em] uppercase ${
                isSolid ? "text-slate-600" : "text-slate-300"
              } ml-[2px] mt-[2px]`}
            >
              Technologies
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-4 ml-auto">
          {!hideLinks && (
            <nav className="hidden lg:flex items-center gap-7">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-semibold transition-colors ${
                    isSolid
                      ? "text-slate-600 hover:text-[#0F62AC]"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          )}

          {hideLinks && (
            <div className="hidden sm:flex items-center gap-6">
              <Link
                href="/#productos"
                className={`text-sm font-semibold transition-colors ${
                  isSolid
                    ? "text-slate-600 hover:text-[#0F62AC]"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                Productos
              </Link>
              <Link
                href="/auditoria"
                className={`text-sm font-semibold transition-colors ${
                  isSolid
                    ? "text-slate-600 hover:text-[#0F62AC]"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                Auditoría Gratuita
              </Link>
            </div>
          )}

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            className={`lg:hidden p-2.5 rounded-xl border transition-colors ${
              isSolid
                ? "border-slate-200 text-[#131428] bg-white hover:bg-slate-100"
                : "border-white/15 text-white bg-white/10 hover:bg-white/20"
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden mx-4 mt-3 max-h-[calc(100dvh-5.5rem)] overflow-y-auto rounded-3xl bg-[#131428] border border-white/10 shadow-2xl p-5 text-white"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-2 px-3 rounded-xl text-sm font-semibold text-slate-200 hover:bg-white/10 hover:text-white transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/productos/pdf-studio"
                onClick={() => setMobileOpen(false)}
                className="py-2 px-3 rounded-xl text-sm font-semibold text-[#5bb0ff] hover:bg-white/10 transition-colors"
              >
                AREM PDF Studio (Planes y Demo)
              </Link>
              <Link
                href="/productos/manejo-de-personal"
                onClick={() => setMobileOpen(false)}
                className="py-2 px-3 rounded-xl text-sm font-semibold text-[#5bb0ff] hover:bg-white/10 transition-colors"
              >
                WorkDesk — Manejo de Personal (SaaS y Medida)
              </Link>
              <Link
                href="/productos/encuestas-a-medida"
                onClick={() => setMobileOpen(false)}
                className="py-2 px-3 rounded-xl text-sm font-semibold text-[#5bb0ff] hover:bg-white/10 transition-colors"
              >
                Metrical Desk — Diagnóstico, 360° y NOM-035
              </Link>
              <div className="pt-3 mt-2 border-t border-white/10 flex flex-col gap-3">
                <Link
                  href="/auditoria"
                  onClick={() => setMobileOpen(false)}
                  className="w-full text-center bg-white/10 hover:bg-white/15 text-white font-semibold py-3 rounded-xl text-sm transition-colors"
                >
                  Solicitar Auditoría Gratuita
                </Link>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#0F62AC] hover:bg-[#0A4B85] text-white font-semibold py-3 rounded-xl text-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Escribir por WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
