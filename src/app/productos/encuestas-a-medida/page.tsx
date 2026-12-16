import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Building2,
  Calculator,
  CalendarRange,
  Check,
  CheckCircle2,
  ClipboardList,
  FileDown,
  MessageCircle,
  Radar,
  Sparkles,
  X,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Button } from "@/components/ui/button";
import { PHONE_DISPLAY, SITE_URL, TEL_HREF, getWhatsAppUrl } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Encuestas a Medida | Evaluación de Procesos, 360° y Dashboards",
  description:
    "Plataforma de encuestas corporativas a medida para evaluación de procesos internos y evaluación 360°, con carga de batería de preguntas propia, formulación a solicitud, Dashboards directivos y reportes PDF desde $35,000 + IVA (uso de hasta 3 meses).",
  alternates: {
    canonical: "/productos/encuestas-a-medida",
  },
  keywords: [
    "encuestas a medida empresas",
    "evaluación de procesos internos",
    "evaluación 360 México",
    "dashboard directivo eNPS Health Index",
    "plataforma diagnóstico organizacional",
    "encuestas corporativas reportes PDF",
  ],
  openGraph: {
    title: "Encuestas a Medida | Evaluación de Procesos y 360°",
    description:
      "Evaluación de procesos y 360° con tus métricas, batería de preguntas propia, Dashboards directivos y reportes PDF. Desde $35,000 + IVA con uso de hasta 3 meses.",
    url: `${SITE_URL}/productos/encuestas-a-medida`,
    images: [
      {
        url: "/encuestas-dashboard.jpg",
        width: 1024,
        height: 678,
        alt: "Dashboard Directivo de Encuestas a Medida AREM Technologies",
      },
    ],
  },
};

const featurePillars = [
  {
    title: "Evaluación de Procesos y 360°",
    description:
      "Mide el desempeño interno de cada departamento, la colaboración interdepartamental o competencias 360° en un flujo guiado por pasos que maximiza la tasa de respuesta.",
    icon: Radar,
  },
  {
    title: "Carga de Tu Batería de Preguntas",
    description:
      "Cargamos tu cuestionario específico: escalas Likert, reactivos por dimensión, evaluación cruzada entre áreas y preguntas abiertas adaptadas a la realidad de tu empresa.",
    icon: ClipboardList,
  },
  {
    title: "Métricas y Formulación a Solicitud",
    description:
      "Implementamos tus fórmulas exactas, ponderaciones e indicadores clave como eNPS Interno, Health Index, semáforos de riesgo y brechas de percepción.",
    icon: Calculator,
  },
  {
    title: "Dashboard Directivo en Tiempo Real",
    description:
      "Visualiza resultados por empresa o área con radar de contraste de percepción (auto-evaluación vs. percepción externa), top fricciones, fortalezas y áreas de mejora.",
    icon: BarChart3,
  },
  {
    title: "Reportes Ejecutivos en PDF y Datos",
    description:
      "Descarga reportes listos para presentar ante dirección en formato PDF y exporta la base consolidada de resultados para análisis complementarios.",
    icon: FileDown,
  },
  {
    title: "Ventana de Uso de Hasta 3 Meses",
    description:
      "Disponibilidad activa hasta por 3 meses para lanzar la campaña, monitorear participación, cerrar evaluaciones y consultar resultados sin pagar suscripciones anuales eternas.",
    icon: CalendarRange,
  },
];

const comparisonRows = [
  {
    feature: "Formulación y métricas",
    arem: "Índices, ponderaciones y fórmulas exactas a solicitud (eNPS, Health Index, brechas)",
    traditional: "Promedios básicos o gráficas genéricas sin lógica cruzada",
  },
  {
    feature: "Evaluación de procesos y 360°",
    arem: "Cruce automático interdepartamental y contraste de percepción en radar",
    traditional: "Requiere exportar a Excel y cruzar datos manualmente por semanas",
  },
  {
    feature: "Reportes para dirección",
    arem: "Dashboard Directivo interactivo + generación de reportes PDF",
    traditional: "Hojas de cálculo crudas difíciles de presentar en junta",
  },
  {
    feature: "Modelo de inversión",
    arem: "Desde $35,000 + IVA con hasta 3 meses de uso incluidos",
    traditional: "Licencias anuales costosas o consultoras de honorarios elevados",
  },
  {
    feature: "Batería de preguntas y experiencia",
    arem: "Carga de tus preguntas específicas, flujo guiado anónimo y modo claro/oscuro",
    traditional: "Formularios planos con marca de terceros y baja participación",
  },
  {
    feature: "Acompañamiento",
    arem: "Implementación llave en mano y atención directa por WhatsApp",
    traditional: "Autoservicio sin apoyo en modelado de métricas ni dashboards",
  },
];

export default function EncuestasMedidaPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Encuestas a Medida AREM",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description:
      "Plataforma de encuestas a medida para evaluación de procesos internos y 360° con batería de preguntas propia, métricas personalizadas, Dashboards directivos y reportes PDF.",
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
                <span>Evaluación de Procesos & 360° · Métricas a Solicitud</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-6xl font-sans font-bold tracking-tight leading-[1.08]">
                Encuestas a Medida
              </h1>

              <p className="text-slate-300 text-sm sm:text-base md:text-xl font-medium leading-relaxed">
                Evalúa procesos internos y desempeño 360° con{" "}
                <strong className="text-white">
                  tu propia batería de preguntas, métricas y formulación específica
                </strong>
                . Obtén Dashboards directivos en tiempo real y reportes ejecutivos en PDF listos para decidir.
              </p>

              <div className="flex flex-wrap gap-2 sm:gap-3 text-xs sm:text-sm font-semibold text-blue-100">
                <span className="px-3 py-1.5 rounded-full bg-white/10 border border-white/10">
                  Desde $35,000 MXN + IVA
                </span>
                <span className="px-3 py-1.5 rounded-full bg-white/10 border border-white/10">
                  Uso de hasta 3 meses
                </span>
                <span className="px-3 py-1.5 rounded-full bg-white/10 border border-white/10">
                  Dashboards + Reportes PDF
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2">
                <a href="#planes" className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto bg-[#0F62AC] hover:bg-[#0A4B85] text-white font-semibold h-12 sm:h-14 px-5 sm:px-8 text-sm sm:text-base rounded-full shadow-lg shadow-[#0F62AC]/25 cursor-pointer"
                  >
                    Ver alcance e inversión <ArrowRight className="ml-2 w-4 h-4 shrink-0" />
                  </Button>
                </a>
                <a
                  href={getWhatsAppUrl(
                    "Hola, quiero definir el alcance y cotizar Encuestas a Medida (evaluación de procesos / 360°)."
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
                    Cotizar Alcance por WhatsApp
                  </Button>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden border border-white/20 shadow-2xl shadow-black/60 bg-white">
                <Image
                  src="/encuestas-dashboard.jpg"
                  alt="Dashboard Directivo de Encuestas a Medida"
                  width={1024}
                  height={678}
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
              Experiencia Completa de Principio a Fin
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#131428] tracking-tight">
              Del cuestionario anónimo al Dashboard Directivo
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            <div className="bg-white rounded-3xl sm:rounded-[2rem] border border-slate-200 p-4 sm:p-5 md:p-6 shadow-sm">
              <div className="rounded-2xl overflow-hidden border border-slate-200 mb-5">
                <Image
                  src="/encuestas-inicio.jpg"
                  alt="Pantalla de inicio de evaluación de procesos internos"
                  width={1024}
                  height={678}
                  className="w-full h-auto object-cover"
                />
              </div>
              <h3 className="text-xl font-bold text-[#131428] mb-2">
                1. Bienvenida clara, anonimato y barra de progreso
              </h3>
              <p className="text-slate-600 text-sm font-medium leading-relaxed">
                Explica al colaborador qué se evaluará y garantiza la confidencialidad de sus respuestas para lograr alta participación, con modo claro y oscuro integrado.
              </p>
            </div>

            <div className="bg-white rounded-3xl sm:rounded-[2rem] border border-slate-200 p-4 sm:p-5 md:p-6 shadow-sm">
              <div className="rounded-2xl overflow-hidden border border-slate-200 mb-5">
                <Image
                  src="/encuestas-mi-area.png"
                  alt="Sección de evaluación interna del área"
                  width={1024}
                  height={675}
                  className="w-full h-auto object-cover"
                />
              </div>
              <h3 className="text-xl font-bold text-[#131428] mb-2">
                2. Auto-evaluación de área y preguntas abiertas
              </h3>
              <p className="text-slate-600 text-sm font-medium leading-relaxed">
                Escalas claras (1 a 5 o personalizadas) para medir definición de procesos, tiempos, comunicación interna y propuestas de mejora directamente del equipo.
              </p>
            </div>

            <div className="bg-white rounded-3xl sm:rounded-[2rem] border border-slate-200 p-4 sm:p-5 md:p-6 shadow-sm">
              <div className="rounded-2xl overflow-hidden border border-slate-200 mb-5">
                <Image
                  src="/encuestas-otras-areas.jpg"
                  alt="Evaluación cruzada interdepartamental y 360"
                  width={1024}
                  height={677}
                  className="w-full h-auto object-cover"
                />
              </div>
              <h3 className="text-xl font-bold text-[#131428] mb-2">
                3. Evaluación cruzada entre áreas y 360°
              </h3>
              <p className="text-slate-600 text-sm font-medium leading-relaxed">
                Cada participante evalúa únicamente las áreas o roles con los que interactúa en eficiencia, calidad, comunicación, colaboración y documentación.
              </p>
            </div>

            <div className="bg-white rounded-3xl sm:rounded-[2rem] border border-slate-200 p-4 sm:p-5 md:p-6 shadow-sm">
              <div className="rounded-2xl overflow-hidden border border-slate-200 mb-5">
                <Image
                  src="/encuestas-dashboard.jpg"
                  alt="Dashboard Directivo con eNPS, Health Index, radar y exportación PDF"
                  width={1024}
                  height={678}
                  className="w-full h-auto object-cover"
                />
              </div>
              <h3 className="text-xl font-bold text-[#131428] mb-2">
                4. Dashboard Directivo y generación de PDF
              </h3>
              <p className="text-slate-600 text-sm font-medium leading-relaxed">
                Participación, eNPS Interno, Health Index, alerta de mayor riesgo, radar de contraste de percepción, top fricciones, fortalezas y exportación en PDF con un clic.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Pillars */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
            <div className="text-[12px] tracking-[0.2em] uppercase text-[#0F62AC] font-bold mb-3">
              Diseñado para Dirección y RH
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-[#131428] tracking-tight mb-4">
              Todo adaptado a tu metodología de evaluación
            </h2>
            <p className="text-slate-600 text-sm sm:text-base md:text-lg font-medium">
              No te obligamos a encajar tu diagnóstico en una plantilla rígida. Configuramos tus preguntas, reglas de cruce y fórmulas exactas.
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
              Inversión y Alcance
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-sans font-bold text-[#131428] mb-4 sm:mb-5 tracking-tight">
              Cotiza tu campaña según el alcance de tu empresa
            </h2>
            <p className="text-slate-600 text-sm sm:text-base md:text-lg font-medium leading-relaxed">
              Inversión transparente en pesos mexicanos (MXN + IVA), enfocada en entregarte resultados claros sin amarrarte a rentas anuales.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Base Custom Project */}
            <div className="relative bg-[#131428] text-white border-2 border-[#0F62AC] rounded-3xl sm:rounded-[2.25rem] p-6 sm:p-8 md:p-10 shadow-2xl shadow-[#0F62AC]/15 flex flex-col justify-between">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 bg-[#0F62AC] text-white text-[11px] sm:text-xs font-bold uppercase tracking-wider px-3.5 sm:px-4 py-1 rounded-full shadow-md whitespace-nowrap">
                <Sparkles className="w-3.5 h-3.5" /> Cotiza para definir alcance
              </div>

              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <h3 className="text-2xl md:text-3xl font-bold">
                    Encuesta a Medida
                  </h3>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-white/10 text-blue-200">
                    Hasta 3 meses de uso
                  </span>
                </div>
                <p className="text-slate-300 text-sm md:text-base font-medium mb-6">
                  Ideal para diagnósticos de procesos internos o evaluaciones 360° con métricas personalizadas y entrega ejecutiva.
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
                    El monto final se define al cotizar número de áreas, reactivos y fórmulas
                  </p>
                </div>

                <ul className="space-y-3.5 mb-8 text-sm md:text-base font-medium text-slate-200">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#3898EC] shrink-0 mt-0.5" />
                    Carga completa de la batería de preguntas específica del cliente
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#3898EC] shrink-0 mt-0.5" />
                    Implementación de métricas y formulación a solicitud (eNPS, Health Index, cruces 360°)
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#3898EC] shrink-0 mt-0.5" />
                    Generación de Dashboards Directivos interactivos y reportes ejecutivos en PDF
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#3898EC] shrink-0 mt-0.5" />
                    Uso activo de la plataforma por hasta 3 meses (lanzamiento, seguimiento y análisis)
                  </li>
                </ul>
              </div>

              <a
                href={getWhatsAppUrl(
                  "Hola, quiero cotizar una campaña de Encuestas a Medida (desde $35,000 + IVA) para definir alcance."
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
                    Corporativo y Multi-Campaña
                  </h3>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700">
                    Escalable
                  </span>
                </div>
                <p className="text-slate-500 text-sm md:text-base font-medium mb-6">
                  Para grupos empresariales con múltiples sedes, evaluaciones 360° periódicas, identidad propia o extensión mayor a 3 meses.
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
                    Múltiples unidades de negocio · Facturación fiscal en México (CFDI)
                  </p>
                </div>

                <ul className="space-y-3.5 mb-8 text-sm md:text-base font-medium text-slate-600">
                  <li className="flex items-start gap-3">
                    <Building2 className="w-5 h-5 text-[#0F62AC] shrink-0 mt-0.5" />
                    Segmentación multi-empresa, múltiples sucursales y comparativas históricas entre periodos
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#0F62AC] shrink-0 mt-0.5" />
                    Reportes PDF diferenciados por gerencia, dirección o unidad operativa
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#0F62AC] shrink-0 mt-0.5" />
                    Opción de extensión continua o integración con WorkDesk (Plataforma de Manejo de Personal)
                  </li>
                </ul>
              </div>

              <a
                href={getWhatsAppUrl(
                  "Hola, me interesa cotizar un proyecto corporativo multi-campaña de Encuestas a Medida."
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  size="lg"
                  className="w-full h-14 rounded-2xl bg-[#131428] hover:bg-[#1e2040] text-white font-bold text-base cursor-pointer"
                >
                  <MessageCircle className="w-5 h-5 mr-2 text-[#25D366]" />
                  Cotizar Proyecto Corporativo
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
              ¿Por qué invertir en Encuestas a Medida frente a formularios genéricos?
            </h2>
            <p className="text-slate-600 text-sm sm:text-base md:text-lg font-medium">
              Las herramientas gratuitas o genéricas capturan respuestas sueltas, pero dejan a tu equipo semanas cruzando hojas de cálculo. Nuestra plataforma entrega indicadores directivos automáticos y reportes PDF listos para actuar.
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
                      Encuestas a Medida AREM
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
                      <Sparkles className="w-4 h-4" /> Encuestas a Medida AREM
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
              Detecta con datos exactos dónde frenan tus procesos
            </h2>
            <p className="text-slate-300 text-sm sm:text-base md:text-lg font-medium">
              Platícanos tu batería de preguntas y métricas objetivo para definir el alcance de tu evaluación por WhatsApp o llamada al{" "}
              <a href={TEL_HREF} className="text-white underline hover:text-[#3898EC]">
                {PHONE_DISPLAY}
              </a>
              .
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 pt-2">
              <a
                href={getWhatsAppUrl(
                  "Hola, quiero cotizar una encuesta de evaluación de procesos / 360° con AREM Technologies."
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
