import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CalendarClock,
  Check,
  CheckCircle2,
  Code2,
  FolderLock,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Users,
  X,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Button } from "@/components/ui/button";
import { PHONE_DISPLAY, SITE_URL, TEL_HREF, getWhatsAppUrl } from "@/lib/contact";

export const metadata: Metadata = {
  title: "WorkDesk | Plataforma de Manejo de Personal, Asistencia GPS y RH",
  description:
    "WorkDesk: plataforma corporativa de manejo de personal con asistencia GPS por geocercas, vacaciones LFT, muro corporativo y expedientes digitales. SaaS $25,000 + IVA/mes hasta 300 usuarios base (+ adicionales) o desarrollo a medida con propiedad del código.",
  alternates: {
    canonical: "/productos/manejo-de-personal",
  },
  keywords: [
    "WorkDesk",
    "WorkDesk AREM",
    "plataforma manejo de personal México",
    "control de asistencia GPS geocercas",
    "software recursos humanos LFT México",
    "gestión de vacaciones y permisos",
    "software RH hasta 300 usuarios",
  ],
  openGraph: {
    title: "WorkDesk | Plataforma de Manejo de Personal — AREM Technologies",
    description:
      "Asistencia GPS por geocercas, vacaciones LFT, muro corporativo y seguridad empresarial. SaaS para hasta 300 usuarios base o desarrollo a medida con propiedad del código.",
    url: `${SITE_URL}/productos/manejo-de-personal`,
    images: [
      {
        url: "/workdesk-dashboard.jpg",
        width: 1024,
        height: 599,
        alt: "WorkDesk — Plataforma de Manejo de Personal de AREM Technologies",
      },
    ],
  },
};

const featurePillars = [
  {
    title: "Asistencia GPS por Geocercas",
    description:
      "Registro de entradas, descansos y salidas validado por geolocalización en zonas autorizadas, con control de incidencias y justificación de retardos.",
    icon: MapPin,
  },
  {
    title: "Vacaciones, Permisos y Calendario",
    description:
      "Gestión de solicitudes de vacaciones, permisos e incapacidades conforme a la LFT y políticas internas, con calendario centralizado por área y rol.",
    icon: CalendarClock,
  },
  {
    title: "Supervisión de Jefaturas",
    description:
      "Flujo de aprobación exclusivo para equipos a cargo y monitor de asistencia en tiempo real para dar seguimiento oportuno a incidencias.",
    icon: UserCheck,
  },
  {
    title: "Panel RH, Expedientes y Muro",
    description:
      "Directorio digital con expedientes privados, administración de sedes, comunicados internos con acuse de recibo y exportación de reportes a Excel.",
    icon: FolderLock,
  },
  {
    title: "Roles, Seguridad y Administración",
    description:
      "Control de accesos por perfil, bloqueo inmediato en bajas, bitácora de auditoría, reporte de incidencias y carga masiva de plantilla.",
    icon: ShieldCheck,
  },
  {
    title: "Automatizaciones Operativas",
    description:
      "Actualización automática de saldos por aniversario, publicaciones de celebraciones internas y depuración programada de comunicados.",
    icon: Users,
  },
];

const comparisonRows = [
  {
    feature: "Modelo de inversión",
    arem: "Tarifa fija SaaS ($25,000 + IVA/mes hasta 300 usuarios + adicionales flexibles) o propiedad total del código",
    traditional: "Cobro por empleado activo que encarece tu crecimiento desde el usuario 1",
  },
  {
    feature: "Propiedad del código fuente",
    arem: "Disponible en modalidad a medida (cero dependencia)",
    traditional: "No disponible (renta permanente obligatoria)",
  },
  {
    feature: "Reglas LFT México nativas",
    arem: "Cumplimiento LFT y reglas configurables según las políticas de tu empresa",
    traditional: "Plantillas genéricas o pensadas para otros países",
  },
  {
    feature: "Control de asistencia GPS y descansos",
    arem: "Asistencia GPS por geocercas, control de descansos y justificación guiada",
    traditional: "Checador básico o módulos extra por separado",
  },
  {
    feature: "Seguridad y privacidad de expedientes",
    arem: "Aislamiento de datos por empresa, expedientes privados y bitácora de auditoría",
    traditional: "Sin visibilidad de base de datos ni reglas técnicas propias",
  },
  {
    feature: "Adaptación y soporte",
    arem: "Adaptaciones incluidas en SaaS o desarrollo 100% a medida + soporte por WhatsApp",
    traditional: "Procesos rígidos y soporte lento por tickets",
  },
];

export default function ManejoPersonalPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "WorkDesk — Plataforma de Manejo de Personal",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description:
      "WorkDesk de AREM Technologies: plataforma integral de Recursos Humanos, control de asistencia por geocercas GPS, solicitudes LFT, muro corporativo y expedientes digitales para hasta 300 usuarios base.",
    offers: {
      "@type": "Offer",
      priceCurrency: "MXN",
      price: "25000",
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
                <Users className="w-3.5 h-3.5 text-[#3898EC] shrink-0" />
                <span>WorkDesk · Plataforma de Manejo de Personal · LFT México</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-6xl font-sans font-bold tracking-tight leading-[1.08]">
                WorkDesk
              </h1>

              <p className="text-slate-300 text-sm sm:text-base md:text-xl font-medium leading-relaxed">
                Nuestra plataforma corporativa de manejo de personal: centraliza asistencia por geocercas GPS, vacaciones conforme a la LFT, supervisión de jefaturas, expedientes privados y comunicación interna en una{" "}
                <strong className="text-white">
                  arquitectura moderna, segura y escalable
                </strong>
                .
              </p>

              <div className="flex flex-wrap gap-2 sm:gap-3 text-xs sm:text-sm font-semibold text-blue-100">
                <span className="px-3 py-1.5 rounded-full bg-white/10 border border-white/10">
                  SaaS: $25,000 + IVA / mes · Hasta 300 usuarios
                </span>
                <span className="px-3 py-1.5 rounded-full bg-white/10 border border-white/10">
                  Escalable con usuarios adicionales
                </span>
                <span className="px-3 py-1.5 rounded-full bg-white/10 border border-white/10">
                  A Medida + Propiedad del Código
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2">
                <a href="#planes" className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto bg-[#0F62AC] hover:bg-[#0A4B85] text-white font-semibold h-12 sm:h-14 px-5 sm:px-8 text-sm sm:text-base rounded-full shadow-lg shadow-[#0F62AC]/25 cursor-pointer"
                  >
                    Ver modalidades y precios <ArrowRight className="ml-2 w-4 h-4 shrink-0" />
                  </Button>
                </a>
                <a
                  href={getWhatsAppUrl(
                    "Hola, quiero solicitar una demo o cotizar WorkDesk (Plataforma de Manejo de Personal)."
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
                    Solicitar Demo por WhatsApp
                  </Button>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden border border-white/20 shadow-2xl shadow-black/60 bg-white">
                <Image
                  src="/workdesk-dashboard.jpg"
                  alt="Dashboard principal de WorkDesk — Plataforma de Manejo de Personal"
                  width={1024}
                  height={599}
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
              Interfaz Real de WorkDesk
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#131428] tracking-tight">
              Control claro para colaboradores, jefaturas y RH
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            <div className="bg-white rounded-3xl sm:rounded-[2rem] border border-slate-200 p-4 sm:p-5 md:p-6 shadow-sm flex flex-col">
              <div className="rounded-2xl overflow-hidden border border-slate-200 mb-5">
                <Image
                  src="/workdesk-login.jpg"
                  alt="Pantalla de acceso de WorkDesk"
                  width={1024}
                  height={601}
                  className="w-full h-auto object-cover"
                />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[#131428] mb-2">
                Acceso Seguro y Experiencia Limpia
              </h3>
              <p className="text-slate-600 text-sm font-medium leading-relaxed">
                Portal unificado para colaboradores con inicio de sesión protegido, bloqueo inmediato en bajas y control de sesiones corporativas.
              </p>
            </div>

            <div className="bg-white rounded-3xl sm:rounded-[2rem] border border-slate-200 p-4 sm:p-5 md:p-6 shadow-sm flex flex-col">
              <div className="rounded-2xl overflow-hidden border border-slate-200 mb-5">
                <Image
                  src="/workdesk-dashboard.jpg"
                  alt="Dashboard ejecutivo y alertas de WorkDesk"
                  width={1024}
                  height={599}
                  className="w-full h-auto object-cover"
                />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[#131428] mb-2">
                Dashboard Ejecutivo y Alertas
              </h3>
              <p className="text-slate-600 text-sm font-medium leading-relaxed">
                Acceso rápido a marcaje de jornada, saldo actualizado de vacaciones, pendientes por atender y avisos recientes de la empresa.
              </p>
            </div>

            <div className="bg-white rounded-3xl sm:rounded-[2rem] border border-slate-200 p-4 sm:p-5 md:p-6 shadow-sm flex flex-col">
              <div className="rounded-2xl overflow-hidden border border-slate-200 mb-5">
                <Image
                  src="/workdesk-asistencia.jpg"
                  alt="Registro de asistencia por geolocalización y geocercas en WorkDesk"
                  width={1024}
                  height={598}
                  className="w-full h-auto object-cover"
                />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[#131428] mb-2">
                Asistencia GPS y Geocercas
              </h3>
              <p className="text-slate-600 text-sm font-medium leading-relaxed">
                Validación geográfica en tiempo real frente a sedes autorizadas, monitoreo de cobertura, control de incidencias y justificación directa.
              </p>
            </div>

            <div className="bg-white rounded-3xl sm:rounded-[2rem] border border-slate-200 p-4 sm:p-5 md:p-6 shadow-sm flex flex-col">
              <div className="rounded-2xl overflow-hidden border border-slate-200 mb-5">
                <Image
                  src="/workdesk-muro.jpg"
                  alt="Muro corporativo de WorkDesk con comunicados oficiales y acuses"
                  width={1024}
                  height={600}
                  className="w-full h-auto object-cover"
                />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[#131428] mb-2">
                Muro Corporativo y Acuses
              </h3>
              <p className="text-slate-600 text-sm font-medium leading-relaxed">
                Comunicados oficiales segmentados por empresa o área con programación de publicaciones, reacciones, comentarios y acuse de recibo.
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
              Módulos Principales
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-[#131428] tracking-tight mb-4">
              Todo lo esencial para gestionar tu plantilla
            </h2>
            <p className="text-slate-600 text-sm sm:text-base md:text-lg font-medium">
              Módulos claros en WorkDesk, adaptables a las políticas de Recursos Humanos y operación de tu empresa.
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

      {/* Commercial Models */}
      <section className="py-14 sm:py-20 md:py-24 bg-slate-50" id="planes">
        <div className="max-w-6xl mx-auto px-4 w-full">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
            <div className="text-[12px] tracking-[0.2em] uppercase text-[#0F62AC] font-bold mb-3 sm:mb-4">
              Modalidades de Contratación
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-sans font-bold text-[#131428] mb-4 sm:mb-5 tracking-tight">
              SaaS listo para operar o desarrollo propio a la medida
            </h2>
            <p className="text-slate-600 text-sm sm:text-base md:text-lg font-medium leading-relaxed">
              Activa WorkDesk en la nube con capacidad amplia desde el primer día o adquiere una implementación personalizada con entrega total del código fuente.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* SaaS Option */}
            <div className="bg-white border border-slate-200 rounded-3xl sm:rounded-[2.25rem] p-6 sm:p-8 md:p-10 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <h3 className="text-2xl md:text-3xl font-bold text-[#131428]">
                    WorkDesk SaaS Corporativo
                  </h3>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#0F62AC]/10 text-[#0F62AC]">
                    Hasta 300 usuarios
                  </span>
                </div>
                <p className="text-slate-500 text-sm md:text-base font-medium mb-6">
                  Plataforma administrada llave en mano con todos los módulos activos y adaptaciones menores incluidas para ajustarse a tus reglas de negocio.
                </p>

                <div className="pb-6 mb-6 border-b border-slate-200">
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#131428] tracking-tight">
                      $25,000
                    </span>
                    <span className="text-sm font-semibold text-slate-500">
                      MXN + IVA / mes
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-[#0F62AC] mt-2">
                    Tarifa mensual predecible · Facturación fiscal en México (CFDI)
                  </p>

                  {/* Attractive 300 Users Highlight Box */}
                  <div className="mt-4 rounded-2xl bg-[#0F62AC]/10 border border-[#0F62AC]/20 p-4">
                    <div className="flex items-center gap-2 text-sm font-bold text-[#131428] mb-1">
                      <Users className="w-4 h-4 text-[#0F62AC] shrink-0" />
                      <span>Hasta 300 usuarios base incluidos</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
                      Cubre a toda tu plantilla actual con una sola mensualidad fija. ¿Tu operación supera los 300 colaboradores? Agrega{" "}
                      <strong className="text-[#131428]">usuarios adicionales con costo preferencial</strong>{" "}
                      en cualquier momento sin cambiar de plataforma.
                    </p>
                  </div>
                </div>

                <ul className="space-y-3.5 mb-8 text-sm md:text-base font-medium text-slate-600">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#0F62AC] shrink-0 mt-0.5" />
                    Todos los módulos: Asistencia GPS, Solicitudes LFT, Jefaturas, Panel RH, Zonas, Muro y Consola Admin
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#0F62AC] shrink-0 mt-0.5" />
                    Incluye adaptaciones menores según las reglas de negocio de tu empresa (políticas de asistencia, solicitudes, feriados y aprobaciones)
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#0F62AC] shrink-0 mt-0.5" />
                    Carga inicial de tu plantilla desde Excel, respaldos automáticos y soporte continuo
                  </li>
                </ul>
              </div>

              <a
                href={getWhatsAppUrl(
                  "Hola, me interesa contratar WorkDesk SaaS ($25,000 + IVA/mes hasta 300 usuarios base)."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full"
              >
                <Button
                  size="lg"
                  className="w-full h-12 sm:h-14 rounded-2xl bg-[#131428] hover:bg-[#1e2040] text-white font-bold text-sm sm:text-base cursor-pointer"
                >
                  <MessageCircle className="w-5 h-5 mr-2 text-[#25D366] shrink-0" />
                  Solicitar WorkDesk SaaS
                </Button>
              </a>
            </div>

            {/* Custom + Code Ownership Option */}
            <div className="relative bg-[#131428] text-white border-2 border-[#0F62AC] rounded-3xl sm:rounded-[2.25rem] p-6 sm:p-8 md:p-10 shadow-2xl shadow-[#0F62AC]/15 flex flex-col justify-between">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 bg-[#0F62AC] text-white text-xs font-bold uppercase tracking-wider px-4 py-1 rounded-full shadow-md whitespace-nowrap">
                <Code2 className="w-3.5 h-3.5" /> Propiedad del Código
              </div>

              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h3 className="text-2xl md:text-3xl font-bold">
                    Software a Medida + Código Fuente
                  </h3>
                </div>
                <p className="text-slate-300 text-sm md:text-base font-medium mb-6">
                  Adaptamos WorkDesk a las políticas exactas de tu organización, sin límite fijo de usuarios en tu infraestructura y entregándote la propiedad total del código.
                </p>

                <div className="pb-6 mb-6 border-b border-white/10">
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
                      Cotización a Medida
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-[#5bb0ff] mt-2">
                    Sin rentas mensuales perpetuas · Activo tecnológico 100% tuyo
                  </p>
                </div>

                <ul className="space-y-3.5 mb-8 text-sm md:text-base font-medium text-slate-200">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#3898EC] shrink-0 mt-0.5" />
                    Entrega completa de código fuente y documentación técnica
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#3898EC] shrink-0 mt-0.5" />
                    Reglas personalizadas de nómina, incidencias, turnos, múltiples empresas e identidad visual propia
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#3898EC] shrink-0 mt-0.5" />
                    Despliegue en tus cuentas corporativas o infraestructura propia + capacitación
                  </li>
                </ul>
              </div>

              <a
                href={getWhatsAppUrl(
                  "Hola, quiero cotizar WorkDesk a la medida con propiedad del código."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full"
              >
                <Button
                  size="lg"
                  className="w-full h-12 sm:h-14 rounded-2xl bg-[#0F62AC] hover:bg-[#0A4B85] text-white font-bold text-sm sm:text-base shadow-lg shadow-[#0F62AC]/25 cursor-pointer"
                >
                  <MessageCircle className="w-5 h-5 mr-2 shrink-0" />
                  Cotizar a Medida por WhatsApp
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
              Comparativa Estratégica
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#131428] tracking-tight mb-4">
              ¿Por qué elegir WorkDesk frente a un software genérico de RH?
            </h2>
            <p className="text-slate-600 text-sm sm:text-base md:text-lg font-medium">
              Las herramientas comerciales tradicionales te cobran por cada empleado nuevo y te obligan a adaptar tu operación a flujos rígidos. Con WorkDesk tienes hasta 300 usuarios base incluidos, cumplimiento LFT y la opción de ser dueño del código.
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
                      WorkDesk (AREM)
                    </span>
                    {row.arem}
                  </div>
                </div>
                <div className="rounded-2xl bg-slate-50 p-3.5 text-sm font-medium text-slate-600 flex items-start gap-2.5">
                  <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-0.5">
                      Plataformas tradicionales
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
                      <Sparkles className="w-4 h-4" /> WorkDesk (AREM)
                    </span>
                  </th>
                  <th className="p-5 text-sm font-bold text-slate-300">
                    Plataformas tradicionales de RH por suscripción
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
              Ordena tu operación de RH y asistencia con WorkDesk
            </h2>
            <p className="text-slate-300 text-sm sm:text-base md:text-lg font-medium">
              Agenda una demostración guiada de WorkDesk o solicita una cotización personalizada por WhatsApp o llamada directa al{" "}
              <a href={TEL_HREF} className="text-white underline hover:text-[#3898EC]">
                {PHONE_DISPLAY}
              </a>
              .
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 pt-2">
              <a
                href={getWhatsAppUrl(
                  "Hola, quiero agendar una demo de WorkDesk (Plataforma de Manejo de Personal)."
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
                  Agendar Demo por WhatsApp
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
