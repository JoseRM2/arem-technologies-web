"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { getWhatsAppUrl } from "@/lib/contact";

export function Hero() {
  return (
    <section className="relative w-full min-h-[100svh] flex items-center justify-center overflow-hidden pt-24 pb-12 sm:pt-28 sm:pb-16 animate-gradient-bg">
      {/* Dynamic Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:32px_32px]"></div>
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[500px] w-[500px] rounded-full bg-[#0F62AC] opacity-20 blur-[150px] animate-pulse-slow"></div>
      </div>

      <div className="max-w-5xl mx-auto px-4 relative z-10 text-center w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center space-y-4 sm:space-y-6"
        >


          {/* White Brand Symbol */}
          <div className="relative flex items-center justify-center pt-1">
            <div className="absolute inset-0 rounded-full bg-[#3898EC]/25 blur-2xl scale-125 pointer-events-none"></div>
            <Image
              src="/arem-symbol-white.png"
              alt="Símbolo AREM Technologies"
              width={96}
              height={96}
              priority
              className="relative w-16 h-16 sm:w-20 sm:h-20 md:w-70 md:h-70 object-contain drop-shadow-[0_0_24px_rgba(56,152,236,0.35)]"
            />
          </div>

          <h1 className="text-[1.85rem] sm:text-4xl md:text-6xl lg:text-[4rem] font-sans font-bold text-white tracking-tight leading-[1.15] sm:leading-[1.1] max-w-5xl">
            Elimina el trabajo manual y escala tu operación con{" "}
            <span className="text-[#3898EC]">Software e IA a Medida</span>
          </h1>

          <p className="text-sm sm:text-base md:text-xl text-slate-300 max-w-3xl font-sans font-medium leading-relaxed">
            Diseñamos software corporativo, automatizaciones inteligentes y herramientas de escritorio como{" "}
            <strong className="text-white">AREM PDF Studio</strong> para reducir retrabajos, ahorrar horas y darte control operativo en tiempo real.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-1 sm:pt-2 w-full sm:w-auto justify-center">
            <Link href="/auditoria" className="w-full sm:w-auto">
              <Button
                size="lg"
                className="w-full sm:w-auto bg-[#0F62AC] hover:bg-[#0A4B85] text-white px-5 sm:px-8 h-12 sm:h-14 text-sm sm:text-base font-semibold rounded-full transition-all shadow-lg shadow-[#0F62AC]/25 border-none cursor-pointer"
              >
                Solicitar Auditoría Gratuita <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 shrink-0" />
              </Button>
            </Link>
            <a
              href={getWhatsAppUrl(
                "Hola, quiero platicar sobre cómo optimizar los procesos de mi empresa con AREM Technologies."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto"
            >
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto border-white/20 bg-white/5 text-white hover:bg-white/15 hover:text-white h-12 sm:h-14 px-5 sm:px-8 text-sm sm:text-base font-semibold rounded-full transition-all cursor-pointer"
              >
                <MessageCircle className="mr-2 h-4 w-4 sm:h-5 sm:w-5 text-[#25D366] shrink-0" />
                Hablar por WhatsApp
              </Button>
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs sm:text-sm text-slate-400 font-medium">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#3898EC] shrink-0" />
              Diagnóstico inicial sin costo
            </span>
            <span className="hidden sm:inline">·</span>
            <span>Atención directa por WhatsApp</span>
            <span className="hidden sm:inline">·</span>
            <span>Remoto y presencial</span>
          </div>

          {/* Highlight Pill for AREM PDF Studio */}
          <Link
            href="/productos/pdf-studio"
            className="group inline-flex items-center gap-3 px-4 py-3 sm:px-5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/15 hover:border-[#0F62AC]/60 text-left transition-all duration-300 w-full sm:w-auto max-w-2xl"
          >
            <div className="w-9 h-9 rounded-xl bg-[#0F62AC]/20 text-[#3898EC] flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="text-xs sm:text-sm">
              <span className="inline-block bg-[#0F62AC] text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full mr-2">
                Nuevo
              </span>
              <span className="text-slate-200 font-semibold">
                AREM PDF Studio — Editor PDF 100% local (Zero-Cloud) desde $150 MXN + IVA/mes
              </span>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-white group-hover:translate-x-1 transition-all shrink-0" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
