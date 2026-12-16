import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Building2,
  Check,
  CheckCircle2,
  DollarSign,
  FileCheck2,
  MessageCircle,
  QrCode,
  Radar,
  Share2,
  Sparkles,
  X,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Button } from "@/components/ui/button";
import { PHONE_DISPLAY, SITE_URL, TEL_HREF, getWhatsAppUrl } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Metrical Desk | Diagnóstico Organizacional, 360°, Retrabajos y NOM-035",
  description:
    "Metrical Desk de AREM Technologies: plataforma de diagnóstico organizacional para evaluar procesos y cuantificar retrabajos en MXN/año, ejecutar evaluación 360° con radar y cumplir la NOM-035-STPS-2018 con Copiloto IA, Modo Kiosko y portal ejecutivo compartido.",
  alternates: {
    canonical: "/productos/encuestas-a-medida",
  },
  keywords: [
    "Metrical Desk",
    "Metrical Desk AREM",
    "diagnóstico organizacional México",
    "cumplimiento NOM-035-STPS-2018",
    "evaluación 360 radar brechas",
    "análisis de procesos y retrabajos MXN",
    "encuestas corporativas modo kiosko",
    "dashboard directivo eNPS clima laboral",
  ],
  openGraph: {
    title: "Metrical Desk | Diagnóstico Organizacional, 360° y NOM-035 — AREM Technologies",
    description:
      "Cuantifica retrabajos en MXN/año, automatiza tu evaluación 360° con radar y genera tu Carpeta de Evidencias NOM-035-STPS en PDF con Copiloto IA, QR y Modo Kiosko.",
    url: `${SITE_URL}/productos/encuestas-a-medida`,
    images: [
      {
        url: "/metrical-panel.jpg",
        width: 1024,
        height: 640,
        alt: "Metrical Desk — Panel General de Diagnóstico Organizacional de AREM Technologies",
      },
    ],
  },
};

const showcaseScreens = [
  {
    src: "/metrical-panel.jpg",
    width: 1024,
    height: 640,
    alt: "Panel General de Metrical Desk con retrabajo detectado y atención prioritaria",
    title: "1. Panel General y Atención Prioritaria",
    description:
      "Visualiza el estado de tu plan, campañas activas, respuestas procesadas, retrabajo detectado en MXN/año y alertas de participación menor al 50% con enlace directo a distribución.",
  },
  {
    src: "/metrical-campaign-hub.jpg",
    width: 1024,
    height: 598,
    alt: "Campaign Hub de Metrical Desk con editor visual, Copiloto IA e importación Excel",
    title: "2. Campaign Hub, Editor Visual y Copiloto IA",
    description:
      "Flujo guiado en 4 pasos para editar reactivos por dimensión, aplicar reglas condicionales (Skip-Logic), importar desde Excel o CSV y redactar preguntas nuevas con Copiloto IA.",
  },
  {
    src: "/metrical-retrabajo.jpg",
    width: 1024,
    height: 600,
    alt: "Valorización económica de retrabajos en MXN por departamento y ranking de cuellos de botella",
    title: "3. Procesos, Retrabajos y Valorización Económica",
    description:
      "Convierte horas semanales perdidas por área en FTEs equivalentes y costo anual en MXN, ubica soluciones en la Matriz Impacto vs. Esfuerzo y ordena cuellos de botella por severidad.",
  },
  {
    src: "/metrical-360.jpg",
    width: 1024,
    height: 600,
    alt: "Evaluación 360° en Metrical Desk con radar comparativo, tabla de brechas y Guía IA 1:1",
    title: "4. Evaluación 360°: Radar, Brechas y Guía IA 1:1",
    description:
      "Contrasta la autoevaluación de cada líder frente a pares y equipo directo, detecta Puntos Ciegos y Fortalezas Ocultas resguardando el anonimato y descarga su PDF individual con radar.",
  },
  {
    src: "/metrical-nom035.jpg",
    width: 1024,
    height: 601,
    alt: "Módulo de cumplimiento NOM-035-STPS-2018 con calificación C_final y Carpeta de Evidencias PDF",
    title: "5. Cumplimiento NOM-035-STPS-2018",
    description:
      "Soporte oficial para Guías I, II y III con calificación C_final, semáforo de riesgo por categoría y dominio psicosocial, más descarga inmediata de la Carpeta de Evidencias STPS en PDF.",
  },
  {
    src: "/metrical-kiosko.jpg",
    width: 1024,
    height: 600,
    alt: "Modo Kiosko de Metrical Desk con verificación anónima por código de empleado",
    title: "6. Modo Kiosko, QR y Portal Ejecutivo",
    description:
      "Recaba respuestas en planta sin correo corporativo mediante códigos QR y Modo Kiosko por código de empleado 100% anónimo, y comparte resultados en un portal web de solo lectura.",
  },
];

const featurePillars = [
  {
    title: "Procesos y Costo de Retrabajo",
    description:
      "Mapa de calor por área y dimensión, Matriz Impacto vs. Esfuerzo para priorizar Quick Wins, horas semanales perdidas, FTEs equivalentes y valorización económica en MXN/año.",
    icon: DollarSign,
  },
  {
    title: "Evaluación 360° desde Organigrama",
    description:
      "Matriz de evaluadores auto-generada según jerarquía, radar comparativo de brechas (Puntos Ciegos y Fortalezas Ocultas), resguardo de anonimato y Guía IA para devolución 1:1.",
    icon: Radar,
  },
  {
    title: "Cumplimiento NOM-035-STPS-2018",
    description:
      "Guías oficiales I, II y III con cálculo exacto C_final, detección de casos que requieren canalización, acciones obligatorias sugeridas y Carpeta de Evidencias STPS lista en PDF.",
    icon: FileCheck2,
  },
  {
    title: "Campaign Hub, Plantillas y Copiloto IA",
    description:
      "Biblioteca con baterías validadas (360°, Procesos, Clima/eNPS, NOM-035), importación Excel, reglas Skip-Logic y Diagnóstico Ejecutivo IA con plan accionable a 30-60-90 días.",
    icon: Sparkles,
  },
  {
    title: "Distribución Omnicanal y Modo Kiosko",
    description:
      "Envía enlaces abiertos o invitaciones únicas por WhatsApp, descarga códigos QR para áreas operativas y habilita el Modo Kiosko con validación por código de empleado sin duplicados.",
    icon: QrCode,
  },
  {
    title: "Portal Ejecutivo y 6 Entregables",
    description:
      "Comparte un portal de solo lectura (/share/...) con rotación inmediata del token, y descarga PDF Ejecutivo, PDF Individual 360°, Carpeta STPS, libro Excel (.xlsx) y CSV anonimizado.",
    icon: Share2,
  },
];

const comparisonRows = [
  {
    feature: "Impacto financiero y procesos",
    arem: "Cuantificación de retrabajos en horas, FTEs y MXN/año + Matriz Impacto vs. Esfuerzo",
    traditional: "Promedios básicos sin traducir fricciones a impacto económico ni prioridad",
  },
  {
    feature: "Cumplimiento NOM-035-STPS",
    arem: "Guías I, II y III integradas con C_final, riesgo por dominio y Carpeta STPS en PDF",
    traditional: "Requiere consultoría externa o fórmulas manuales propensas a error en Excel",
  },
  {
    feature: "Evaluación 360°",
    arem: "Matriz auto-generada desde organigrama, radar de brechas y Guía IA para sesiones 1:1",
    traditional: "Cruces manuales por semanas y sin alertas de puntos ciegos ni anonimato",
  },
  {
    feature: "Alcance en planta y operación",
    arem: "WhatsApp directo, código QR descargable y Modo Kiosko anónimo con código de empleado",
    traditional: "Depende de que todo el personal tenga correo corporativo activo",
  },
  {
    feature: "Reportes y entrega a dirección",
    arem: "Portal Ejecutivo web de solo lectura + 6 entregables (PDF, Excel, CSV) + Plan IA 30-60-90",
    traditional: "Hojas de cálculo crudas difíciles de presentar ante dirección o comités",
  },
  {
    feature: "Privacidad e inversión",
    arem: "Portal aislado por empresa, umbral de anonimato y planes por campaña desde $35,000 + IVA o Enterprise",
    traditional: "Suscripciones cerradas con costo por usuario y sin soporte técnico local",
  },
];

export default function MetricalDeskPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Metrical Desk — Diagnóstico Organizacional",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description:
      "Metrical Desk de AREM Technologies: plataforma de diagnóstico organizacional para evaluar procesos y cuantificar retrabajos en MXN/año, ejecutar evaluación 360° con radar, cumplir NOM-035-STPS-2018 y generar planes de acción con Copiloto IA.",
    offers: {
      "@type": "Offer",
      priceCurrency: "MXN",
      price: "35000",
    },
    provider: {
      "@type": "Organization",
      name: "AREM Technologies",
      url: SITE_URL,
    },
  };

  return (
    <main className="min-h-screen flex flex-col w-full bg-white selection:bg-[#0F62AC] selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />

      {/* Dark Hero */}
      <section className="relative w-full pt-24 sm:pt-32 pb-14 md:pb-24 overflow-hidden animate-gradient-bg">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:32px_32px]"></div>
          <div className="absolute top-0 right-0 m-auto h-[450px] w-[450px] rounded-full bg-[#0F62AC] opacity-20 blur-[140px]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <Link
            href="/"
            className="inline-flex items-center text-white text-sm font-semibold hover:bg-white/15 mb-6 sm:mb-8 bg-white/10 px-4 py-2 rounded-full backdrop-blur-md transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver al Inicio
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 text-white space-y-4 sm:space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 rounded-2xl sm:rounded-full bg-[#0F62AC]/20 border border-[#0F62AC]/40 text-blue-200 text-[11px] sm:text-xs font-bold uppercase tracking-wider leading-snug">
                <BarChart3 className="w-3.5 h-3.5 text-[#3898EC] shrink-0" />
                <span>Metrical Desk · Diagnóstico Organizacional · 360° · Retrabajos · NOM-035</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-6xl font-sans font-bold tracking-tight leading-[1.08]">
                Metrical Desk
              </h1>

              <p className="text-slate-300 text-sm sm:text-base md:text-xl font-medium leading-relaxed">
                Tu espacio exclusivo de diagnóstico organizacional para{" "}
                <strong className="text-white">
                  evaluar procesos y cuantificar retrabajos en MXN/año
                </strong>
                , ejecutar evaluaciones 360° con radar de brechas y cumplir la{" "}
                <strong className="text-white">NOM-035-STPS-2018</strong> con Copiloto IA, Modo Kiosko y portal ejecutivo compartido.
              </p>

              <div className="flex flex-wrap gap-2 sm:gap-3 text-xs sm:text-sm font-semibold text-blue-100">
                <span className="px-3 py-1.5 rounded-full bg-white/10 border border-white/10">
                  Desde $35,000 MXN + IVA
                </span>
                <span className="px-3 py-1.5 rounded-full bg-white/10 border border-white/10">
                  NOM-035-STPS + 360° + Retrabajos
                </span>
                <span className="px-3 py-1.5 rounded-full bg-white/10 border border-white/10">
                  Copiloto IA + Portal Ejecutivo
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2">
                <a href="#planes" className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto bg-[#0F62AC] hover:bg-[#0A4B85] text-white font-semibold h-12 sm:h-14 px-5 sm:px-8 text-sm sm:text-base rounded-full shadow-lg shadow-[#0F62AC]/25 cursor-pointer"
                  >
                    Ver planes y alcance <ArrowRight className="ml-2 w-4 h-4 shrink-0" />
                  </Button>
                </a>
                <a
                  href={getWhatsAppUrl(
                    "Hola, quiero conocer más y cotizar Metrical Desk (diagnóstico organizacional, procesos/retrabajos, 360° y NOM-035)."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto"
                >
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto border-white/20 bg-white/5 text-white hover:bg-white/15 hover:text-white font-semibold h-12 sm:h-14 px-5 sm:px-8 text-sm sm:text-base rounded-full cursor-pointer"
                  >
                    <MessageCircle className="mr-2 w-5 h-5 text-[#25D366] shrink-0" />
                    Cotizar por WhatsApp
                  </Button>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden border border-white/20 shadow-2xl shadow-black/60 bg-white">
                <Image
                  src="/metrical-panel.jpg"
                  alt="Panel General de Metrical Desk — Diagnóstico Organizacional"
                  width={1024}
                  height={640}
                  priority
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Screenshots Showcase */}
      <section className="py-14 sm:py-16 md:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <div className="text-[12px] tracking-[0.2em] uppercase text-[#0F62AC] font-bold mb-3">
              Recorrido del Portal
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#131428] tracking-tight">
              Del diseño de campaña al plan de acción ejecutivo
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {showcaseScreens.map((screen) => (
              <div
                key={screen.title}
                className="bg-white rounded-3xl sm:rounded-[2rem] border border-slate-200 p-4 sm:p-5 md:p-6 shadow-sm"
              >
                <div className="rounded-2xl overflow-hidden border border-slate-200 mb-5">
                  <Image
                    src={screen.src}
                    alt={screen.alt}
                    width={screen.width}
                    height={screen.height}
                    className="w-full h-auto object-cover"
                  />
                </div>
                <h3 className="text-xl font-bold text-[#131428] mb-2">
                  {screen.title}
                </h3>
                <p className="text-slate-600 text-sm font-medium leading-relaxed">
                  {screen.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Pillars */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
            <div className="text-[12px] tracking-[0.2em] uppercase text-[#0F62AC] font-bold mb-3">
              Capacidades de Metrical Desk
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-[#131428] tracking-tight mb-4">
              Diagnóstico integral listo para Dirección y RH
            </h2>
            <p className="text-slate-600 text-sm sm:text-base md:text-lg font-medium">
              Autogestiona campañas con baterías validadas o carga tus propios reactivos, asegurando participación en oficina y planta con anonimato protegido.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {featurePillars.map((pillar) => (
              <div
                key={pillar.title}
                className="bg-slate-50/70 border border-slate-100 rounded-3xl sm:rounded-[2rem] p-5 sm:p-7 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-2xl bg-white shadow-sm text-[#0F62AC] flex items-center justify-center mb-5">
                  <pillar.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-[#131428] mb-3">
                  {pillar.title}
                </h3>
                <p className="text-slate-600 text-sm md:text-base font-medium leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing & Scope */}
      <section className="py-14 sm:py-20 md:py-24 bg-slate-50" id="planes">
        <div className="max-w-6xl mx-auto px-4 w-full">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
            <div className="text-[12px] tracking-[0.2em] uppercase text-[#0F62AC] font-bold mb-3 sm:mb-4">
              Inversión y Planes
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-sans font-bold text-[#131428] mb-4 sm:mb-5 tracking-tight">
              Escala según tus campañas, sedes y módulos
            </h2>
            <p className="text-slate-600 text-sm sm:text-base md:text-lg font-medium leading-relaxed">
              Cada empresa cuenta con un portal aislado y exclusivo administrado según su cupo de campañas, colaboradores, módulos activos y Copiloto IA.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Base Custom Campaign */}
            <div className="relative bg-[#131428] text-white border-2 border-[#0F62AC] rounded-3xl sm:rounded-[2.25rem] p-6 sm:p-8 md:p-10 shadow-2xl shadow-[#0F62AC]/15 flex flex-col justify-between">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 bg-[#0F62AC] text-white text-[11px] sm:text-xs font-bold uppercase tracking-wider px-3.5 sm:px-4 py-1 rounded-full shadow-md whitespace-nowrap">
                <Sparkles className="w-3.5 h-3.5" /> Cotiza para definir alcance
              </div>

              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <h3 className="text-2xl md:text-3xl font-bold">
                    Campaña a Medida
                  </h3>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-white/10 text-blue-200">
                    Hasta 3 meses de uso
                  </span>
                </div>
                <p className="text-slate-300 text-sm md:text-base font-medium mb-6">
                  Ideal para lanzar un diagnóstico puntual de Procesos y Retrabajos, Evaluación 360°, Cumplimiento NOM-035-STPS o Clima Organizacional.
                </p>

                <div className="pb-6 mb-6 border-b border-white/10">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#5bb0ff] mb-1">
                    Inversión inicial
                  </div>
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
                      Desde $35,000
                    </span>
                    <span className="text-sm font-semibold text-slate-300">
                      MXN + IVA
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-emerald-300 mt-2">
                    Alcance definido por número de colaboradores, módulos activos y requerimientos
                  </p>
                </div>

                <ul className="space-y-3.5 mb-8 text-sm md:text-base font-medium text-slate-200">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#3898EC] shrink-0 mt-0.5" />
                    Portal exclusivo para tu empresa con batería validada o carga de tus preguntas y fórmulas
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#3898EC] shrink-0 mt-0.5" />
                    Módulo a elegir: Procesos y Retrabajos (MXN/año), Evaluación 360°, NOM-035-STPS o Clima/eNPS
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#3898EC] shrink-0 mt-0.5" />
                    Distribución por enlace, invitaciones WhatsApp, código QR y Modo Kiosko en planta
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#3898EC] shrink-0 mt-0.5" />
                    Dashboard interactivo, portal compartido para dirección y exportación PDF, Excel y CSV
                  </li>
                </ul>
              </div>

              <a
                href={getWhatsAppUrl(
                  "Hola, quiero cotizar una campaña de Metrical Desk (desde $35,000 + IVA) para definir alcance y módulos."
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  size="lg"
                  className="w-full h-14 rounded-2xl bg-[#0F62AC] hover:bg-[#0A4B85] text-white font-bold text-base shadow-lg shadow-[#0F62AC]/25 cursor-pointer"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Definir Alcance por WhatsApp
                </Button>
              </a>
            </div>

            {/* Enterprise / Multi-campaña */}
            <div className="bg-white border border-slate-200 rounded-3xl sm:rounded-[2.25rem] p-6 sm:p-8 md:p-10 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <h3 className="text-2xl md:text-3xl font-bold text-[#131428]">
                    Portal Corporativo / Plan Enterprise
                  </h3>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700">
                    Multi-Campaña
                  </span>
                </div>
                <p className="text-slate-500 text-sm md:text-base font-medium mb-6">
                  Para organizaciones que ejecutan múltiples diagnósticos al año en varias sedes o plantas con operación continua y todos los módulos habilitados.
                </p>

                <div className="pb-6 mb-6 border-b border-slate-200">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#0F62AC] mb-1">
                    Esquema personalizado
                  </div>
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className="text-3xl md:text-5xl font-extrabold text-[#131428] tracking-tight">
                      Cotización a Medida
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-slate-500 mt-2">
                    Cupo de campañas y colaboradores adaptado · Facturación fiscal en México (CFDI)
                  </p>
                </div>

                <ul className="space-y-3.5 mb-8 text-sm md:text-base font-medium text-slate-600">
                  <li className="flex items-start gap-3">
                    <Building2 className="w-5 h-5 text-[#0F62AC] shrink-0 mt-0.5" />
                    Todos los módulos activos: NOM-035-STPS (Guías I–III), 360°, Procesos/Retrabajos y Clima
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#0F62AC] shrink-0 mt-0.5" />
                    Copiloto IA para redacción de baterías, Guías 1:1 y Diagnóstico Ejecutivo 30-60-90 días
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#0F62AC] shrink-0 mt-0.5" />
                    Portal Ejecutivo Compartido con control de acceso por token y los 6 entregables completos
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#0F62AC] shrink-0 mt-0.5" />
                    Opción de integración con{" "}
                    <Link
                      href="/productos/manejo-de-personal"
                      className="text-[#0F62AC] underline hover:text-[#0A4B85]"
                    >
                      WorkDesk
                    </Link>{" "}
                    para sincronizar padrón y estructura organizacional
                  </li>
                </ul>
              </div>

              <a
                href={getWhatsAppUrl(
                  "Hola, me interesa cotizar un Plan Enterprise multi-campaña de Metrical Desk para nuestra empresa."
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  size="lg"
                  className="w-full h-14 rounded-2xl bg-[#131428] hover:bg-[#1e2040] text-white font-bold text-base cursor-pointer"
                >
                  <MessageCircle className="w-5 h-5 mr-2 text-[#25D366]" />
                  Cotizar Plan Enterprise
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Value Comparison (without naming competitors) */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
            <div className="text-[12px] tracking-[0.2em] uppercase text-[#0F62AC] font-bold mb-3">
              Comparativa de Valor
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#131428] tracking-tight mb-4">
              ¿Por qué elegir Metrical Desk frente a formularios genéricos?
            </h2>
            <p className="text-slate-600 text-sm sm:text-base md:text-lg font-medium">
              Las herramientas de encuestas convencionales solo recopilan respuestas aisladas. Metrical Desk traduce percepciones en cumplimiento normativo, impacto económico real y planes de acción ejecutivos.
            </p>
          </div>

          {/* Mobile Stacked Cards */}
          <div className="md:hidden space-y-4">
            {comparisonRows.map((row) => (
              <div
                key={row.feature}
                className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm space-y-3"
              >
                <div className="font-bold text-[#131428] text-base">
                  {row.feature}
                </div>
                <div className="rounded-2xl bg-[#0F62AC]/10 p-3.5 text-sm font-semibold text-[#131428] flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-[#0F62AC] mb-0.5">
                      Metrical Desk
                    </span>
                    {row.arem}
                  </div>
                </div>
                <div className="rounded-2xl bg-slate-50 p-3.5 text-sm font-medium text-slate-600 flex items-start gap-2.5">
                  <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-0.5">
                      Formularios genéricos
                    </span>
                    {row.traditional}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto rounded-[2rem] border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#131428] text-white">
                  <th className="p-5 text-sm font-bold">Criterio</th>
                  <th className="p-5 text-sm font-bold bg-[#0F62AC]">
                    <span className="inline-flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4" /> Metrical Desk
                    </span>
                  </th>
                  <th className="p-5 text-sm font-bold text-slate-300">
                    Formularios genéricos y plataformas rígidas
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white text-sm font-medium">
                {comparisonRows.map((row) => (
                  <tr key={row.feature} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-5 font-bold text-[#131428]">{row.feature}</td>
                    <td className="p-5 bg-[#0F62AC]/5 text-[#131428] font-semibold">
                      <span className="inline-flex items-start gap-2">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{row.arem}</span>
                      </span>
                    </td>
                    <td className="p-5 text-slate-500">
                      <span className="inline-flex items-start gap-2">
                        <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                        <span>{row.traditional}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="pb-16 sm:pb-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto bg-[#131428] rounded-3xl md:rounded-[2.5rem] p-6 sm:p-8 md:p-14 text-center text-white relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#0F62AC] rounded-full blur-[100px] opacity-25 pointer-events-none"></div>
          <div className="relative z-10 max-w-2xl mx-auto space-y-5 sm:space-y-6">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
              Convierte el diagnóstico organizacional en decisiones y ahorro medible
            </h2>
            <p className="text-slate-300 text-sm sm:text-base md:text-lg font-medium">
              Agenda una demo de Metrical Desk o define el alcance de tu campaña de Procesos, 360° o NOM-035 por WhatsApp o llamada al{" "}
              <a href={TEL_HREF} className="text-white underline hover:text-[#3898EC]">
                {PHONE_DISPLAY}
              </a>
              .
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 pt-2">
              <a
                href={getWhatsAppUrl(
                  "Hola, quiero agendar una demo o cotizar Metrical Desk con AREM Technologies."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto"
              >
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-[#0F62AC] hover:bg-[#0A4B85] text-white font-bold h-12 sm:h-14 px-5 sm:px-8 text-sm sm:text-base rounded-full cursor-pointer"
                >
                  <MessageCircle className="w-5 h-5 mr-2 shrink-0" />
                  Cotizar por WhatsApp
                </Button>
              </a>
              <Link href="/auditoria" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto border-white/20 bg-white/5 text-white hover:bg-white/15 hover:text-white font-bold h-12 sm:h-14 px-5 sm:px-8 text-sm sm:text-base rounded-full cursor-pointer"
                >
                  Solicitar Auditoría Gratuita
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
