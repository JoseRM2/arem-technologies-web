"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  Lock,
  MessageCircle,
  SearchCheck,
  Users,
  Layers,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { getWhatsAppUrl } from "@/lib/contact";

const ecosystemProducts = [
  {
    title: "Encuesta Web de Análisis de Procesos",
    badge: "Diagnóstico Operativo",
    description:
      "Plataforma interactiva para detectar cuellos de botella, retrabajos y fricciones entre áreas con dashboards directivos en tiempo real.",
    href: "/servicios/auditoria",
    icon: SearchCheck,
  },
  {
    title: "Plataforma de Manejo de Personal",
    badge: "Operación en Campo",
    description:
      "Control centralizado de asistencia por geocercas, gestión de solicitudes, portal de empleado y muro corporativo a la medida.",
    href: "/servicios/desarrollo",
    icon: Users,
  },
  {
    title: "Facturación OCR, Extracción y ERP",
    badge: "Automatización & Medida",
    description:
      "Pipelines sin doble captura, lectura inteligente de documentos y sistemas internos diseñados exactamente para tu flujo de negocio.",
    href: "/servicios/estandarizacion",
    icon: Layers,
  },
];

export function Products() {
  return (
    <section className="py-20 md:py-28 bg-white" id="productos">
      <div className="max-w-7xl mx-auto px-4 w-full">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <div className="text-[12px] tracking-[0.2em] uppercase text-[#0F62AC] font-bold mb-4">
            Ecosistema AREM
          </div>
          <h2 className="text-4xl md:text-5xl font-sans font-bold text-[#131428] mb-5 tracking-tight">
            Productos y Plataformas
          </h2>
          <p className="text-slate-600 text-lg font-sans font-medium leading-relaxed">
            Soluciones listas para implementar en tu empresa y arquitecturas propias que adaptamos a tu operación sin saturar tu presupuesto.
          </p>
        </motion.div>

        {/* Spotlight Product: AREM PDF Studio */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden bg-[#131428] rounded-[2rem] md:rounded-[3rem] p-8 md:p-14 shadow-2xl border border-white/10 mb-10"
        >
          <div className="absolute top-0 right-0 -translate-y-1/3 translate-x-1/4 w-80 h-80 bg-[#0F62AC] rounded-full blur-[120px] opacity-25 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/4 w-72 h-72 bg-[#0F62AC] rounded-full blur-[120px] opacity-15 pointer-events-none"></div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 text-white space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0F62AC]/20 border border-[#0F62AC]/40 text-blue-200 text-xs font-bold uppercase tracking-wider">
                <Lock className="w-3.5 h-3.5 text-[#3898EC]" />
                Producto Destacado · 100% Local (Zero-Cloud)
              </div>

              <h3 className="text-3xl md:text-5xl font-sans font-bold tracking-tight leading-tight">
                AREM PDF Studio
              </h3>

              <p className="text-slate-300 text-base md:text-lg font-medium leading-relaxed">
                Suite profesional de escritorio para visualizar, editar texto directamente sobre la página, censurar con seguridad forense, aplicar OCR offline y convertir documentos con Office{" "}
                <strong className="text-white">sin subir tus archivos confidenciales a la nube</strong>.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-blue-50 font-medium">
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
              <div className="flex flex-wrap gap-2.5 pt-1">
                <span className="px-3.5 py-1.5 rounded-full bg-white/10 border border-white/10 text-xs font-bold text-white">
                  Desde $150 + IVA / mes
                </span>
                <span className="px-3.5 py-1.5 rounded-full bg-white/10 border border-white/10 text-xs font-bold text-emerald-300">
                  Ahorra +75% frente a suites en la nube
                </span>
                <span className="px-3.5 py-1.5 rounded-full bg-white/10 border border-white/10 text-xs font-bold text-blue-200">
                  Licencia perpetua disponible
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <Link href="/productos/pdf-studio">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto bg-[#0F62AC] hover:bg-[#0A4B85] text-white font-semibold h-13 px-7 rounded-full shadow-lg shadow-[#0F62AC]/25 cursor-pointer"
                  >
                    Ver funciones y planes <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
                <a
                  href={getWhatsAppUrl(
                    "Hola, me interesa conocer más y cotizar licencias de AREM PDF Studio."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto border-white/20 bg-white/5 text-white hover:bg-white/15 hover:text-white font-semibold h-13 px-7 rounded-full cursor-pointer"
                  >
                    <MessageCircle className="mr-2 w-4 h-4 text-[#25D366]" />
                    Cotizar por WhatsApp
                  </Button>
                </a>
              </div>
            </div>

            {/* Product Visual Preview */}
            <div className="lg:col-span-6 relative">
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

        {/* Secondary Ecosystem Preview Cards (Links to dedicated pages for SEO & zero clutter) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ecosystemProducts.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group bg-slate-50/80 hover:bg-white border border-slate-100 hover:border-[#0F62AC]/30 rounded-[2rem] p-7 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-white shadow-sm border border-slate-100 flex items-center justify-center text-[#0F62AC]">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F62AC] bg-[#0F62AC]/10 px-3 py-1 rounded-full">
                    {item.badge}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[#131428] mb-2.5 group-hover:text-[#0F62AC] transition-colors">
                  {item.title}
                </h3>
                <p className="text-slate-500 text-sm font-medium leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>
              <span className="inline-flex items-center gap-2 text-sm font-bold text-[#131428] group-hover:text-[#0F62AC] transition-colors">
                <FileText className="w-4 h-4" />
                Explorar detalle <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
