"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Lock,
  MessageCircle,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { getWhatsAppUrl } from "@/lib/contact";

export function Products() {
  return (
    <section className="py-14 sm:py-20 md:py-28 bg-white" id="productos">
      <div className="max-w-7xl mx-auto px-4 w-full">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-14"
        >
          <div className="text-[12px] tracking-[0.2em] uppercase text-[#0F62AC] font-bold mb-3 sm:mb-4">
            Ecosistema AREM
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold text-[#131428] mb-4 sm:mb-5 tracking-tight">
            Productos y Plataformas
          </h2>
          <p className="text-slate-600 text-base sm:text-lg font-sans font-medium leading-relaxed">
            Soluciones listas para implementar en tu empresa y arquitecturas propias que adaptamos a tu operación sin saturar tu presupuesto.
          </p>
        </motion.div>

        <div className="space-y-8 sm:space-y-10">
          {/* Spotlight Product 1: AREM PDF Studio */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden bg-[#131428] rounded-3xl md:rounded-[3rem] p-5 sm:p-8 md:p-14 shadow-2xl border border-white/10"
          >
            <div className="absolute top-0 right-0 -translate-y-1/3 translate-x-1/4 w-80 h-80 bg-[#0F62AC] rounded-full blur-[120px] opacity-25 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/4 w-72 h-72 bg-[#0F62AC] rounded-full blur-[120px] opacity-15 pointer-events-none"></div>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center">
              <div className="lg:col-span-6 text-white space-y-4 sm:space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 rounded-2xl sm:rounded-full bg-[#0F62AC]/20 border border-[#0F62AC]/40 text-blue-200 text-[11px] sm:text-xs font-bold uppercase tracking-wider leading-snug">
                  <Lock className="w-3.5 h-3.5 text-[#3898EC] shrink-0" />
                  <span>Producto Destacado · 100% Local (Zero-Cloud)</span>
                </div>

                <h3 className="text-2xl sm:text-3xl md:text-5xl font-sans font-bold tracking-tight leading-tight">
                  AREM PDF Studio
                </h3>

                <p className="text-slate-300 text-sm sm:text-base md:text-lg font-medium leading-relaxed">
                  Suite profesional de escritorio para visualizar, editar texto directamente sobre la página, censurar con seguridad forense, aplicar OCR offline y convertir documentos con Office{" "}
                  <strong className="text-white">
                    sin subir tus archivos confidenciales a la nube
                  </strong>
                  .
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 text-sm text-blue-50 font-medium">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#3898EC] shrink-0" />
                    Edición WYSIWYG y fuentes reales
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#3898EC] shrink-0" />
                    Censura forense y cifrado AES-256
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#3898EC] shrink-0" />
                    OCR offline, firmas y formularios
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#3898EC] shrink-0" />
                    Pago mensual, anual o perpetuo
                  </div>
                </div>

                {/* Value Chips */}
                <div className="flex flex-wrap gap-2 pt-1">
                  <span className="px-3 py-1.5 rounded-full bg-white/10 border border-white/10 text-xs font-bold text-white">
                    Desde $150 + IVA / mes
                  </span>
                  <span className="px-3 py-1.5 rounded-full bg-white/10 border border-white/10 text-xs font-bold text-emerald-300">
                    Ahorra +75% frente a suites en la nube
                  </span>
                  <span className="px-3 py-1.5 rounded-full bg-white/10 border border-white/10 text-xs font-bold text-blue-200">
                    Licencia perpetua disponible
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-1 sm:pt-2">
                  <Link href="/productos/pdf-studio" className="w-full sm:w-auto">
                    <Button
                      size="lg"
                      className="w-full sm:w-auto bg-[#0F62AC] hover:bg-[#0A4B85] text-white font-semibold h-12 sm:h-13 px-5 sm:px-7 text-sm sm:text-base rounded-full shadow-lg shadow-[#0F62AC]/25 cursor-pointer"
                    >
                      Ver funciones y planes <ArrowRight className="ml-2 w-4 h-4 shrink-0" />
                    </Button>
                  </Link>
                  <a
                    href={getWhatsAppUrl(
                      "Hola, me interesa conocer más y cotizar licencias de AREM PDF Studio."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto"
                  >
                    <Button
                      size="lg"
                      variant="outline"
                      className="w-full sm:w-auto border-white/20 bg-white/5 text-white hover:bg-white/15 hover:text-white font-semibold h-12 sm:h-13 px-5 sm:px-7 text-sm sm:text-base rounded-full cursor-pointer"
                    >
                      <MessageCircle className="mr-2 w-4 h-4 text-[#25D366] shrink-0" />
                      Cotizar por WhatsApp
                    </Button>
                  </a>
                </div>
              </div>

              {/* Product Visual Preview (First on mobile for quick recognition) */}
              <div className="lg:col-span-6 order-first lg:order-last relative">
                <div className="relative rounded-2xl overflow-hidden border border-white/20 shadow-2xl shadow-black/60 bg-white">
                  <Image
                    src="/pdf-studio-editor.jpg"
                    alt="Interfaz del editor AREM PDF Studio"
                    width={1024}
                    height={641}
                    className="w-full h-auto object-cover"
                  />
                </div>
                <div className="hidden sm:block absolute -bottom-5 -left-5 w-48 md:w-56 rounded-xl overflow-hidden border border-white/25 shadow-2xl bg-white">
                  <Image
                    src="/pdf-studio-welcome.jpg"
                    alt="Pantalla de bienvenida AREM PDF Studio"
                    width={1024}
                    height={650}
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Spotlight Product 2: WorkDesk (Plataforma de Manejo de Personal) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden bg-[#131428] rounded-3xl md:rounded-[3rem] p-5 sm:p-8 md:p-14 shadow-2xl border border-white/10"
          >
            <div className="absolute top-0 left-0 -translate-y-1/3 -translate-x-1/4 w-80 h-80 bg-[#0F62AC] rounded-full blur-[120px] opacity-25 pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 translate-y-1/3 translate-x-1/4 w-72 h-72 bg-[#0F62AC] rounded-full blur-[120px] opacity-15 pointer-events-none"></div>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center">
              {/* Product Visual Preview */}
              <div className="lg:col-span-6 order-first relative">
                <div className="relative rounded-2xl overflow-hidden border border-white/20 shadow-2xl shadow-black/60 bg-white">
                  <Image
                    src="/workdesk-dashboard.jpg"
                    alt="Panel principal de WorkDesk — Plataforma de Manejo de Personal"
                    width={1024}
                    height={599}
                    className="w-full h-auto object-cover"
                  />
                </div>
                <div className="hidden sm:block absolute -bottom-5 -right-5 w-52 md:w-60 rounded-xl overflow-hidden border border-white/25 shadow-2xl bg-white">
                  <Image
                    src="/workdesk-asistencia.jpg"
                    alt="Control de asistencia con geocercas GPS en WorkDesk"
                    width={1024}
                    height={598}
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-6 text-white space-y-4 sm:space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 rounded-2xl sm:rounded-full bg-[#0F62AC]/20 border border-[#0F62AC]/40 text-blue-200 text-[11px] sm:text-xs font-bold uppercase tracking-wider leading-snug">
                  <Users className="w-3.5 h-3.5 text-[#3898EC] shrink-0" />
                  <span>WorkDesk · Plataforma de Manejo de Personal · LFT México</span>
                </div>

                <h3 className="text-2xl sm:text-3xl md:text-5xl font-sans font-bold tracking-tight leading-tight">
                  WorkDesk
                </h3>

                <p className="text-slate-300 text-sm sm:text-base md:text-lg font-medium leading-relaxed">
                  Controla asistencia validada por{" "}
                  <strong className="text-white">geocercas GPS</strong>, vacaciones y permisos conforme a la LFT, descansos, muro corporativo, expedientes privados y automatizaciones en un solo ecosistema seguro, con adaptaciones a tus reglas de negocio.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 text-sm text-blue-50 font-medium">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#3898EC] shrink-0" />
                    Asistencia GPS por geocercas y descansos
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#3898EC] shrink-0" />
                    Vacaciones LFT, permisos y calendario
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#3898EC] shrink-0" />
                    Roles por área, seguridad y auditoría
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#3898EC] shrink-0" />
                    Hasta 300 usuarios base (+ adicionales)
                  </div>
                </div>

                {/* Value Chips */}
                <div className="flex flex-wrap gap-2 pt-1">
                  <span className="px-3 py-1.5 rounded-full bg-white/10 border border-white/10 text-xs font-bold text-white">
                    SaaS: $25,000 + IVA / mes · Hasta 300 usuarios
                  </span>
                  <span className="px-3 py-1.5 rounded-full bg-white/10 border border-white/10 text-xs font-bold text-emerald-300">
                    Opción A Medida + Propiedad del Código
                  </span>
                  <span className="px-3 py-1.5 rounded-full bg-white/10 border border-white/10 text-xs font-bold text-blue-200">
                    Adicionales flexibles + ajustes menores
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-1 sm:pt-2">
                  <Link href="/productos/manejo-de-personal" className="w-full sm:w-auto">
                    <Button
                      size="lg"
                      className="w-full sm:w-auto bg-[#0F62AC] hover:bg-[#0A4B85] text-white font-semibold h-12 sm:h-13 px-5 sm:px-7 text-sm sm:text-base rounded-full shadow-lg shadow-[#0F62AC]/25 cursor-pointer"
                    >
                      Ver módulos y planes <ArrowRight className="ml-2 w-4 h-4 shrink-0" />
                    </Button>
                  </Link>
                  <a
                    href={getWhatsAppUrl(
                      "Hola, me interesa conocer más y cotizar WorkDesk (Plataforma de Manejo de Personal) de AREM Technologies."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto"
                  >
                    <Button
                      size="lg"
                      variant="outline"
                      className="w-full sm:w-auto border-white/20 bg-white/5 text-white hover:bg-white/15 hover:text-white font-semibold h-12 sm:h-13 px-5 sm:px-7 text-sm sm:text-base rounded-full cursor-pointer"
                    >
                      <MessageCircle className="mr-2 w-4 h-4 text-[#25D366] shrink-0" />
                      Cotizar por WhatsApp
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Spotlight Product 3: Metrical Desk */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden bg-[#131428] rounded-3xl md:rounded-[3rem] p-5 sm:p-8 md:p-14 shadow-2xl border border-white/10"
          >
            <div className="absolute top-0 right-0 -translate-y-1/3 translate-x-1/4 w-80 h-80 bg-[#0F62AC] rounded-full blur-[120px] opacity-25 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/4 w-72 h-72 bg-[#0F62AC] rounded-full blur-[120px] opacity-15 pointer-events-none"></div>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center">
              <div className="lg:col-span-6 text-white space-y-4 sm:space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 rounded-2xl sm:rounded-full bg-[#0F62AC]/20 border border-[#0F62AC]/40 text-blue-200 text-[11px] sm:text-xs font-bold uppercase tracking-wider leading-snug">
                  <BarChart3 className="w-3.5 h-3.5 text-[#3898EC] shrink-0" />
                  <span>Metrical Desk · Diagnóstico Organizacional · 360° · NOM-035</span>
                </div>

                <h3 className="text-2xl sm:text-3xl md:text-5xl font-sans font-bold tracking-tight leading-tight">
                  Metrical Desk
                </h3>

                <p className="text-slate-300 text-sm sm:text-base md:text-lg font-medium leading-relaxed">
                  Portal exclusivo de diagnóstico organizacional para detectar cuellos de botella y{" "}
                  <strong className="text-white">
                    cuantificar retrabajos en MXN/año
                  </strong>
                  , ejecutar evaluaciones 360° con radar y cumplir la NOM-035-STPS-2018 con Copiloto IA, Modo Kiosko y reportes ejecutivos.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 text-sm text-blue-50 font-medium">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#3898EC] shrink-0" />
                    Procesos y costo de retrabajos en MXN/año
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#3898EC] shrink-0" />
                    Evaluación 360° con radar y brechas
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#3898EC] shrink-0" />
                    Cumplimiento NOM-035-STPS (Guías I–III)
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#3898EC] shrink-0" />
                    Copiloto IA, Modo Kiosko y Portal Ejecutivo
                  </div>
                </div>

                {/* Value Chips */}
                <div className="flex flex-wrap gap-2 pt-1">
                  <span className="px-3 py-1.5 rounded-full bg-white/10 border border-white/10 text-xs font-bold text-white">
                    Desde $35,000 + IVA
                  </span>
                  <span className="px-3 py-1.5 rounded-full bg-white/10 border border-white/10 text-xs font-bold text-emerald-300">
                    NOM-035 + 360° + Retrabajos
                  </span>
                  <span className="px-3 py-1.5 rounded-full bg-white/10 border border-white/10 text-xs font-bold text-blue-200">
                    6 entregables (PDF, Excel, Web)
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-1 sm:pt-2">
                  <Link href="/productos/encuestas-a-medida" className="w-full sm:w-auto">
                    <Button
                      size="lg"
                      className="w-full sm:w-auto bg-[#0F62AC] hover:bg-[#0A4B85] text-white font-semibold h-12 sm:h-13 px-5 sm:px-7 text-sm sm:text-base rounded-full shadow-lg shadow-[#0F62AC]/25 cursor-pointer"
                    >
                      Ver módulos y planes <ArrowRight className="ml-2 w-4 h-4 shrink-0" />
                    </Button>
                  </Link>
                  <a
                    href={getWhatsAppUrl(
                      "Hola, me interesa conocer más y cotizar Metrical Desk (procesos, retrabajos, 360° y NOM-035) de AREM Technologies."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto"
                  >
                    <Button
                      size="lg"
                      variant="outline"
                      className="w-full sm:w-auto border-white/20 bg-white/5 text-white hover:bg-white/15 hover:text-white font-semibold h-12 sm:h-13 px-5 sm:px-7 text-sm sm:text-base rounded-full cursor-pointer"
                    >
                      <MessageCircle className="mr-2 w-4 h-4 text-[#25D366] shrink-0" />
                      Cotizar por WhatsApp
                    </Button>
                  </a>
                </div>
              </div>

              {/* Product Visual Preview */}
              <div className="lg:col-span-6 order-first lg:order-last relative">
                <div className="relative rounded-2xl overflow-hidden border border-white/20 shadow-2xl shadow-black/60 bg-white">
                  <Image
                    src="/metrical-panel.jpg"
                    alt="Panel General de Metrical Desk — Diagnóstico Organizacional"
                    width={1024}
                    height={640}
                    className="w-full h-auto object-cover"
                  />
                </div>
                <div className="hidden sm:block absolute -bottom-5 -left-5 w-48 md:w-56 rounded-xl overflow-hidden border border-white/25 shadow-2xl bg-white">
                  <Image
                    src="/metrical-360.jpg"
                    alt="Evaluación 360° con radar y brechas en Metrical Desk"
                    width={1024}
                    height={600}
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
