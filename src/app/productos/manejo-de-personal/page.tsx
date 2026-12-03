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
  title: "Plataforma de Manejo de Personal | Asistencia GPS, RH y LFT México",
  description:
    "Sistema corporativo de manejo de personal con asistencia GPS por geocercas, vacaciones LFT automáticas, muro corporativo, expedientes privados y 4 niveles de seguridad. Disponible en SaaS ($25,000 + IVA/mes) o desarrollo a medida con propiedad del código.",
  keywords: [
    "plataforma manejo de personal México",
    "control de asistencia GPS geocercas",
    "software recursos humanos LFT México",
    "gestión de vacaciones y permisos",
    "muro corporativo y expedientes digitales",
    "software RH con propiedad del código",
  ],
  openGraph: {
    title: "Plataforma de Manejo de Personal | AREM Technologies",
    description:
      "Asistencia GPS con geocercas, vacaciones LFT automáticas, 4 roles con seguridad activa y automatización diaria. SaaS mensual o desarrollo a medida con propiedad del código.",
    url: `${SITE_URL}/productos/manejo-de-personal`,
    images: [
      {
        url: "/personal-dashboard.jpg",
        width: 1024,
        height: 675,
        alt: "Plataforma de Manejo de Personal de AREM Technologies",
      },
    ],
  },
};

const featurePillars = [
  {
    title: "Asistencia GPS por Geocercas y Descansos",
    description:
      "Marcaje de Entrada, Descanso y Salida validado por GPS contra sedes autorizadas (fórmula Haversine). Control inteligente de 60 minutos acumulables en tramos, cooldown de 5 minutos contra dobles clics, salida protegida y justificación guiada de retardos reales.",
    icon: MapPin,
  },
  {
    title: "Solicitudes LFT, Medios Días y Calendario",
    description:
      "Vacaciones, Vacaciones Pagadas (5–10 días), Extraordinarias proporcionales LFT, permisos con/sin goce e incapacidad. Soporta medios días (0.5), excluye fines de semana y feriados LFT/empresa, aplica anticipación de 10 días (excepción RH) y reembolsa saldos al cancelar.",
    icon: CalendarClock,
  },
  {
    title: "Supervisión de Jefaturas y Faltas Automáticas",
    description:
      "Bandeja exclusiva para aprobar o rechazar solicitudes de subordinados directos con descuento automático de saldo. Monitor de asistencia en tiempo real con regla exacta por colaborador: cada 3 retardos se calcula automáticamente 1 falta.",
    icon: UserCheck,
  },
  {
    title: "Panel RH, Expediente Digital y Muro Corporativo",
    description:
      "Alta integral con cálculo LFT (< 1 año = 0 días), zonas geocercadas interactivas, documentos privados protegidos con URLs firmadas temporales y validación de Magic Bytes, comunicados programables con acuse de recibo obligatorio y exportación a Excel.",
    icon: FolderLock,
  },
  {
    title: "4 Roles, Seguridad Activa y Consola Admin",
    description:
      "Colaborador, Jefatura, Recursos Humanos y Administrador técnico oculto. Bloqueo inmediato en bajas (login, middleware y sesión), cierre por inactividad, cabeceras CSP/HSTS/X-Frame-Options, rate limiting, bitácora con IP/hora CDMX e importación masiva desde Excel (49 columnas).",
    icon: ShieldCheck,
  },
  {
    title: "Automatizaciones Diarias (8:00 AM CDMX)",
    description:
      "Cron diario automático sin intervención manual: felicitaciones segmentadas de cumpleaños y aniversarios sin duplicados, abono automático de vacaciones LFT por antigüedad (12 a 22+ días compensando saldos negativos) y depuración de comunicados vencidos.",
    icon: Users,
  },
];

const comparisonRows = [
  {
    feature: "Modelo de inversión",
    arem: "Tarifa fija SaaS ($25,000 + IVA/mes) o propiedad total del código",
    traditional: "Cobro por empleado activo que encarece tu crecimiento",
  },
  {
    feature: "Propiedad del código fuente",
    arem: "Disponible en modalidad a medida (cero dependencia)",
    traditional: "No disponible (renta permanente obligatoria)",
  },
  {
    feature: "Reglas LFT México nativas",
    arem: "Medios días (0.5), saldos negativos, abono por aniversario y 3 retardos = 1 falta",
    traditional: "Plantillas genéricas o pensadas para otros países",
  },
  {
    feature: "Control de asistencia GPS y descansos",
    arem: "Geocercas Haversine, descanso acumulable de 60 min y salida protegida",
    traditional: "Checador básico o módulos extra por separado",
  },
  {
    feature: "Seguridad y privacidad de expedientes",
    arem: "RLS en PostgreSQL, URLs firmadas temporales, Magic Bytes y bitácora IP/CDMX",
    traditional: "Sin visibilidad de base de datos ni reglas técnicas propias",
  },
  {
    feature: "Adaptación y soporte",
    arem: "Flujos ajustados a tu empresa y trato directo por WhatsApp",
    traditional: "Procesos rígidos y soporte lento por tickets",
  },
];

export default function ManejoPersonalPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Plataforma de Manejo de Personal AREM",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description:
      "Plataforma integral de Recursos Humanos, control de asistencia por geocercas GPS, solicitudes LFT, muro corporativo, expedientes digitales y automatización diaria.",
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
      <section className="relative w-full pt-32 pb-20 md:pb-28 overflow-hidden animate-gradient-bg">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:32px_32px]"></div>
          <div className="absolute top-0 right-0 m-auto h-[450px] w-[450px] rounded-full bg-[#0F62AC] opacity-20 blur-[140px]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <Link
            href="/"
            className="inline-flex items-center text-white text-sm font-semibold hover:bg-white/15 mb-8 bg-white/10 px-4 py-2 rounded-full backdrop-blur-md transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver al Inicio
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 text-white space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0F62AC]/20 border border-[#0F62AC]/40 text-blue-200 text-xs font-bold uppercase tracking-wider">
                <Users className="w-3.5 h-3.5 text-[#3898EC]" />
                SaaS Corporativo & A Medida · LFT México
              </div>

              <h1 className="text-4xl md:text-6xl font-sans font-bold tracking-tight leading-[1.08]">
                Plataforma de Manejo de Personal
              </h1>

              <p className="text-slate-300 text-base md:text-xl font-medium leading-relaxed">
                Centraliza asistencia por geocercas GPS, solicitudes conforme a la LFT, supervisión de jefaturas, expedientes privados y comunicación interna en una{" "}
                <strong className="text-white">
                  arquitectura empresarial segura y automatizada
                </strong>
                .
              </p>

              <div className="flex flex-wrap gap-3 text-xs sm:text-sm font-semibold text-blue-100">
                <span className="px-3.5 py-1.5 rounded-full bg-white/10 border border-white/10">
                  SaaS: $25,000 MXN + IVA / mes
                </span>
                <span className="px-3.5 py-1.5 rounded-full bg-white/10 border border-white/10">
                  A Medida + Propiedad del Código
                </span>
                <span className="px-3.5 py-1.5 rounded-full bg-white/10 border border-white/10">
                  4 niveles de acceso + RLS
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <a href="#planes">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto bg-[#0F62AC] hover:bg-[#0A4B85] text-white font-semibold h-14 px-8 rounded-full shadow-lg shadow-[#0F62AC]/25 cursor-pointer"
                  >
                    Ver modalidades y precios <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </a>
                <a
                  href={getWhatsAppUrl(
                    "Hola, quiero solicitar una demo o cotizar la Plataforma de Manejo de Personal."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto border-white/20 bg-white/5 text-white hover:bg-white/15 hover:text-white font-semibold h-14 px-8 rounded-full cursor-pointer"
                  >
                    <MessageCircle className="mr-2 w-5 h-5 text-[#25D366]" />
                    Solicitar Demo por WhatsApp
                  </Button>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden border border-white/20 shadow-2xl shadow-black/60 bg-white">
                <Image
                  src="/personal-dashboard.jpg"
                  alt="Dashboard principal de la Plataforma de Manejo de Personal"
                  width={1024}
                  height={675}
                  priority
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Screenshots Showcase */}
      <section className="py-16 md:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="text-[12px] tracking-[0.2em] uppercase text-[#0F62AC] font-bold mb-3">
              Interfaz Real en Operación
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#131428] tracking-tight">
              Control claro para colaboradores, jefaturas y RH
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-[2rem] border border-slate-200 p-5 shadow-sm flex flex-col">
              <div className="rounded-2xl overflow-hidden border border-slate-200 mb-5">
                <Image
                  src="/personal-dashboard.jpg"
                  alt="Inicio y notificaciones proactivas de la plataforma"
                  width={1024}
                  height={675}
                  className="w-full h-auto object-cover"
                />
              </div>
              <h3 className="text-lg font-bold text-[#131428] mb-2">
                Dashboard Ejecutivo y Alertas
              </h3>
              <p className="text-slate-600 text-sm font-medium leading-relaxed">
                Acceso en un clic a marcaje de jornada, saldo actualizado de vacaciones (medios días y saldos negativos), pendientes por resolver y avisos recientes.
              </p>
            </div>

            <div className="bg-white rounded-[2rem] border border-slate-200 p-5 shadow-sm flex flex-col">
              <div className="rounded-2xl overflow-hidden border border-slate-200 mb-5">
                <Image
                  src="/personal-asistencia.jpg"
                  alt="Registro de asistencia por geolocalización y geocercas"
                  width={1024}
                  height={673}
                  className="w-full h-auto object-cover"
                />
              </div>
              <h3 className="text-lg font-bold text-[#131428] mb-2">
                Asistencia GPS y Geocercas
              </h3>
              <p className="text-slate-600 text-sm font-medium leading-relaxed">
                Validación geográfica en tiempo real contra sedes autorizadas, monitoreo espacial de cobertura, control de 3 retardos = 1 falta y justificación directa.
              </p>
            </div>

            <div className="bg-white rounded-[2rem] border border-slate-200 p-5 shadow-sm flex flex-col">
              <div className="rounded-2xl overflow-hidden border border-slate-200 mb-5">
                <Image
                  src="/personal-muro.jpg"
                  alt="Muro corporativo con comunicados oficiales y acuses"
                  width={1024}
                  height={677}
                  className="w-full h-auto object-cover"
                />
              </div>
              <h3 className="text-lg font-bold text-[#131428] mb-2">
                Muro Corporativo y Acuses
              </h3>
              <p className="text-slate-600 text-sm font-medium leading-relaxed">
                Comunicados oficiales segmentados por empresa o área con programación de publicación/eliminación, reacciones, comentarios moderados y acuse de recibo.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Pillars */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="text-[12px] tracking-[0.2em] uppercase text-[#0F62AC] font-bold mb-3">
              Arquitectura Empresarial
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-[#131428] tracking-tight mb-4">
              Módulos completos diseñados para la operación en México
            </h2>
            <p className="text-slate-600 text-base md:text-lg font-medium">
              Construida sobre Next.js con App Router y Server Actions, PostgreSQL con Row Level Security (Supabase), Storage privado y automatizaciones diarias a las 8:00 AM CDMX.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featurePillars.map((pillar) => (
              <div
                key={pillar.title}
                className="bg-slate-50/70 border border-slate-100 rounded-[2rem] p-7 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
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
      <section className="py-20 md:py-24 bg-slate-50" id="planes">
        <div className="max-w-6xl mx-auto px-4 w-full">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="text-[12px] tracking-[0.2em] uppercase text-[#0F62AC] font-bold mb-4">
              Modalidades de Contratación
            </div>
            <h2 className="text-3xl md:text-5xl font-sans font-bold text-[#131428] mb-5 tracking-tight">
              SaaS listo para operar o desarrollo propio a la medida
            </h2>
            <p className="text-slate-600 text-base md:text-lg font-medium leading-relaxed">
              Elige entre activar nuestra nube administrada con tarifa mensual fija o adquirir una implementación personalizada con entrega total del código fuente.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* SaaS Option */}
            <div className="bg-white border border-slate-200 rounded-[2.25rem] p-8 md:p-10 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h3 className="text-2xl md:text-3xl font-bold text-[#131428]">
                    SaaS Corporativo
                  </h3>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700">
                    Implementación Rápida
                  </span>
                </div>
                <p className="text-slate-500 text-sm md:text-base font-medium mb-6">
                  Plataforma administrada llave en mano con todos los módulos activos, seguridad RLS y respaldos incluidos.
                </p>

                <div className="pb-6 mb-6 border-b border-slate-200">
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className="text-4xl md:text-5xl font-extrabold text-[#131428] tracking-tight">
                      $25,000
                    </span>
                    <span className="text-sm font-semibold text-slate-500">
                      MXN + IVA / mes
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-[#0F62AC] mt-2">
                    Tarifa mensual predecible · Facturación fiscal en México (CFDI)
                  </p>
                </div>

                <ul className="space-y-3.5 mb-8 text-sm md:text-base font-medium text-slate-600">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#0F62AC] shrink-0 mt-0.5" />
                    Todos los módulos: Asistencia GPS, Solicitudes LFT, Jefaturas, Panel RH, Zonas, Muro y Consola Admin
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#0F62AC] shrink-0 mt-0.5" />
                    Base de datos PostgreSQL con RLS, almacenamiento privado y cron diario automatizado
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#0F62AC] shrink-0 mt-0.5" />
                    Importación inicial masiva desde Excel (49 columnas) y soporte continuo
                  </li>
                </ul>
              </div>

              <a
                href={getWhatsAppUrl(
                  "Hola, me interesa contratar el plan SaaS ($25,000 + IVA/mes) de la Plataforma de Manejo de Personal."
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  size="lg"
                  className="w-full h-14 rounded-2xl bg-[#131428] hover:bg-[#1e2040] text-white font-bold text-base cursor-pointer"
                >
                  <MessageCircle className="w-5 h-5 mr-2 text-[#25D366]" />
                  Solicitar SaaS por WhatsApp
                </Button>
              </a>
            </div>

            {/* Custom + Code Ownership Option */}
            <div className="relative bg-[#131428] text-white border-2 border-[#0F62AC] rounded-[2.25rem] p-8 md:p-10 shadow-2xl shadow-[#0F62AC]/15 flex flex-col justify-between">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 bg-[#0F62AC] text-white text-xs font-bold uppercase tracking-wider px-4 py-1 rounded-full shadow-md">
                <Code2 className="w-3.5 h-3.5" /> Propiedad del Código
              </div>

              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h3 className="text-2xl md:text-3xl font-bold">
                    Software a Medida + Código Fuente
                  </h3>
                </div>
                <p className="text-slate-300 text-sm md:text-base font-medium mb-6">
                  Adaptamos la plataforma a las políticas exactas de tu organización, la desplegamos en tu propia infraestructura y te entregamos la propiedad total del código.
                </p>

                <div className="pb-6 mb-6 border-b border-white/10">
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className="text-3xl md:text-5xl font-extrabold tracking-tight">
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
                    Entrega completa de código fuente (Next.js + Supabase/PostgreSQL) y documentación técnica
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#3898EC] shrink-0 mt-0.5" />
                    Reglas personalizadas de nómina, incidencias, turnos, múltiples empresas e identidad visual propia
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#3898EC] shrink-0 mt-0.5" />
                    Despliegue en tus cuentas corporativas (Vercel/Supabase o infraestructura propia) + capacitación
                  </li>
                </ul>
              </div>

              <a
                href={getWhatsAppUrl(
                  "Hola, quiero cotizar la Plataforma de Manejo de Personal a la medida con propiedad del código."
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  size="lg"
                  className="w-full h-14 rounded-2xl bg-[#0F62AC] hover:bg-[#0A4B85] text-white font-bold text-base shadow-lg shadow-[#0F62AC]/25 cursor-pointer"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Cotizar a Medida por WhatsApp
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Value Comparison (without naming competitors) */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="text-[12px] tracking-[0.2em] uppercase text-[#0F62AC] font-bold mb-3">
              Comparativa Estratégica
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#131428] tracking-tight mb-4">
              ¿Por qué elegir nuestra plataforma frente a un software genérico de RH?
            </h2>
            <p className="text-slate-600 text-base md:text-lg font-medium">
              Las herramientas comerciales tradicionales te cobran por cada empleado nuevo y te obligan a adaptar tu operación a flujos rígidos. Con AREM tienes control total, cumplimiento LFT nativo y la opción de ser dueño del código.
            </p>
          </div>

          <div className="overflow-x-auto rounded-[2rem] border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse min-w-[620px]">
              <thead>
                <tr className="bg-[#131428] text-white">
                  <th className="p-5 text-sm font-bold">Criterio</th>
                  <th className="p-5 text-sm font-bold bg-[#0F62AC]">
                    <span className="inline-flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4" /> Plataforma AREM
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
      <section className="pb-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto bg-[#131428] rounded-[2.5rem] p-8 md:p-14 text-center text-white relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#0F62AC] rounded-full blur-[100px] opacity-25 pointer-events-none"></div>
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Ordena tu operación de RH y asistencia en tiempo real
            </h2>
            <p className="text-slate-300 text-base md:text-lg font-medium">
              Agenda una demostración guiada de la plataforma o solicita una cotización personalizada por WhatsApp o llamada directa al{" "}
              <a href={TEL_HREF} className="text-white underline hover:text-[#3898EC]">
                {PHONE_DISPLAY}
              </a>
              .
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2">
              <a
                href={getWhatsAppUrl(
                  "Hola, quiero agendar una demo de la Plataforma de Manejo de Personal."
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-[#0F62AC] hover:bg-[#0A4B85] text-white font-bold h-14 px-8 rounded-full cursor-pointer"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Agendar Demo por WhatsApp
                </Button>
              </a>
              <Link href="/auditoria">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto border-white/20 bg-white/5 text-white hover:bg-white/15 hover:text-white font-bold h-14 px-8 rounded-full cursor-pointer"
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
