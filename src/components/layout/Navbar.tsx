"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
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

export function Navbar({ hideLinks = false }: { hideLinks?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link
          href="/"
          className="flex flex-col items-start justify-center cursor-pointer hover:opacity-80 transition-opacity"
        >
          <span
            className={`font-extrabold text-[36px] md:text-[40px] leading-none tracking-tighter ${
              scrolled ? "text-[#131428]" : "text-white"
            }`}
          >
            AREM
          </span>
          <span
            className={`font-bold text-[8px] leading-[1] tracking-[0.25em] uppercase ${
              scrolled ? "text-slate-600" : "text-slate-300"
            } ml-[2px] mt-[1px]`}
          >
            Technologies
          </span>
        </Link>

        <div className="flex items-center gap-4 ml-auto">
          {!hideLinks && (
            <nav className="hidden lg:flex items-center gap-7">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-semibold transition-colors ${
                    scrolled
                      ? "text-slate-600 hover:text-[#0F62AC]"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <a
                href={getWhatsAppUrl(
                  "Hola, me gustaría agendar una asesoría con AREM Technologies."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#0F62AC] hover:bg-[#0A4B85] text-white rounded-full px-5 py-2.5 text-sm font-semibold transition-all shadow-md shadow-[#0F62AC]/20"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </nav>
          )}

          {hideLinks && (
            <div className="hidden sm:flex items-center gap-3">
              <Link
                href="/productos/pdf-studio"
                className={`text-sm font-semibold transition-colors ${
                  scrolled
                    ? "text-slate-600 hover:text-[#0F62AC]"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                AREM PDF Studio
              </Link>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#0F62AC] hover:bg-[#0A4B85] text-white rounded-full px-5 py-2.5 text-sm font-semibold transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </div>
          )}

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            className={`lg:hidden p-2.5 rounded-xl border transition-colors ${
              scrolled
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
            className="lg:hidden mx-4 mt-3 rounded-3xl bg-[#131428] border border-white/10 shadow-2xl p-6 text-white"
          >
            <div className="flex flex-col gap-3">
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
                Manejo de Personal (SaaS y Medida)
              </Link>
              <Link
                href="/productos/encuestas-a-medida"
                onClick={() => setMobileOpen(false)}
                className="py-2 px-3 rounded-xl text-sm font-semibold text-[#5bb0ff] hover:bg-white/10 transition-colors"
              >
                Encuestas a Medida (Procesos y 360°)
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
