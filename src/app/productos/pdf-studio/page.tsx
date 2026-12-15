import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Cpu,
  Edit3,
  FileSpreadsheet,
  Layers,
  Lock,
  MessageCircle,
  ScanText,
  ShieldAlert,
  Sparkles,
  X,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/sections/Footer";
import { PdfStudioPricing } from "@/components/sections/PdfStudioPricing";
import { Button } from "@/components/ui/button";
import { PHONE_DISPLAY, SITE_URL, TEL_HREF, getWhatsAppUrl } from "@/lib/contact";

export const metadata: Metadata = {
  title: "AREM PDF Studio | Editor PDF Profesional 100% Local (Zero-Cloud)",
  description:
    "Suite de escritorio nativa para editar texto WYSIWYG, censurar con seguridad forense, cifrar con AES-256, aplicar OCR offline y convertir documentos sin subir archivos a la nube. Licencias desde $150 MXN + IVA/mes o pago único.",
  alternates: {
    canonical: "/productos/pdf-studio",
  },
  keywords: [
    "AREM PDF Studio",
    "editor PDF escritorio México",
    "editor PDF sin suscripción cara",
    "editor PDF offline Zero-Cloud",
    "censura forense PDF",
    "OCR PDF offline",
    "alternativa PDF corporativo",
  ],
  openGraph: {
    title: "AREM PDF Studio | Editor PDF 100% Local y Licencias Corporativas",
    description:
      "Edita texto, censura datos sensibles, cifra en AES-256 y convierte documentos sin nube. Ahorra más del 75% frente a suites tradicionales por suscripción.",
    url: `${SITE_URL}/productos/pdf-studio`,
    images: [
      {
        url: "/pdf-studio-editor.jpg",
        width: 1024,
        height: 641,
        alt: "AREM PDF Studio en acción",
      },
    ],
  },
};

const featurePillars = [
  {
    title: "Edición Directa de Texto (WYSIWYG)",
    description:
      "Detección inteligente por párrafos y columnas sobre la hoja. Conserva negritas y cursivas mixtas en un mismo bloque, color real, alineación autodetectada, reflujo en vivo, buscar/reemplazar e incrustación de fuentes TrueType (.ttf).",
    icon: Edit3,
  },
  {
    title: "100% Local (Zero-Cloud) y Nativo",
    description:
      "Construido con motor nativo de escritorio (Rust y Tauri). Tus contratos, nóminas, facturas y documentos legales nunca salen de tu computadora ni dependen de internet.",
    icon: Cpu,
  },
  {
    title: "Censura Forense y Cifrado AES-256",
    description:
      "Elimina físicamente información confidencial del documento (no solo un cuadro negro encima), protege con contraseñas AES-256 y comprime archivos pesados sin perder legibilidad.",
    icon: ShieldAlert,
  },
  {
    title: "OCR Offline y Conversión Integrada",
    description:
      "Convierte PDFs escaneados en documentos buscables en español o inglés sin conexión. Exporta texto y tablas a Word (.docx) o CSV, pasa imágenes a PDF y convierte archivos de oficina.",
    icon: ScanText,
  },
  {
    title: "Organización Estructural Avanzada",
    description:
      "Une y divide por rangos, reordena miniaturas con Drag & Drop, rota páginas, recorta márgenes, agrega encabezados, pies de página, folios, marcadores y edita metadatos.",
    icon: Layers,
  },
  {
    title: "Firmas, Anotaciones, Formularios y Comparador",
    description:
      "Inserta firmas manuscritas o PNG transparente, sellos, marcas de agua y notas adhesivas. Llena o crea campos AcroForm y compara visualmente dos versiones del mismo documento.",
    icon: FileSpreadsheet,
  },
];

const comparisonRows = [
  {
    feature: "Costo por usuario al mes",
    arem: "$100 – $150 MXN + IVA",
    traditional: "~$400 – $550+ MXN / usuario",
  },
  {
    feature: "Inversión anual (10 equipos)",
    arem: "$10,000 MXN + IVA (ahorras 2 meses)",
    traditional: "~$48,000 – $65,000+ MXN / año",
  },
  {
    feature: "Licencia perpetua (pago único)",
    arem: "Disponible en todos los planes",
    traditional: "No disponible (renta permanente)",
  },
  {
    feature: "Privacidad de archivos",
    arem: "100% local en tu equipo (Zero-Cloud)",
    traditional: "Depende de nube y cuenta obligatoria",
  },
  {
    feature: "Censura forense, OCR offline y comparador",
    arem: "Incluidos sin costo adicional",
    traditional: "Solo en planes de gama alta",
  },
  {
    feature: "Soporte y facturación",
    arem: "WhatsApp directo y CFDI en México",
    traditional: "Tickets internacionales",
  },
];

export default function PdfStudioPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "AREM PDF Studio",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Windows, macOS",
    description:
      "Suite de escritorio nativa 100% local (Zero-Cloud) para visualizar, editar texto WYSIWYG, censurar, cifrar AES-256, aplicar OCR offline y convertir documentos PDF.",
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "MXN",
      lowPrice: "150",
      highPrice: "30000",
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
                <Lock className="w-3.5 h-3.5 text-[#3898EC] shrink-0" />
                <span>Suite de Escritorio Nativa · Zero-Cloud</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-6xl font-sans font-bold tracking-tight leading-[1.08]">
                AREM PDF Studio
              </h1>

              <p className="text-slate-300 text-sm sm:text-base md:text-xl font-medium leading-relaxed">
                Visualiza, edita texto directamente sobre el documento, censura datos sensibles de forma irreversible, aplica OCR y convierte archivos{" "}
                <strong className="text-white">sin subir un solo byte a la nube</strong>.
              </p>

              <div className="flex flex-wrap gap-2 sm:gap-3 text-xs sm:text-sm font-semibold text-blue-100">
                <span className="px-3 py-1.5 rounded-full bg-white/10 border border-white/10">
                  Desde $150 MXN + IVA / mes
                </span>
                <span className="px-3 py-1.5 rounded-full bg-white/10 border border-white/10">
                  Licencia perpetua disponible
                </span>
                <span className="px-3 py-1.5 rounded-full bg-white/10 border border-white/10">
                  Tema claro y oscuro
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2">
                <a href="#planes" className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto bg-[#0F62AC] hover:bg-[#0A4B85] text-white font-semibold h-12 sm:h-14 px-5 sm:px-8 text-sm sm:text-base rounded-full shadow-lg shadow-[#0F62AC]/25 cursor-pointer"
                  >
                    Ver planes y precios <ArrowRight className="ml-2 w-4 h-4 shrink-0" />
                  </Button>
                </a>
                <a
                  href={getWhatsAppUrl(
                    "Hola, quiero solicitar una demo o cotizar licencias de AREM PDF Studio."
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
                  src="/pdf-studio-editor.jpg"
                  alt="AREM PDF Studio - Editor profesional con cinta Ribbon y miniaturas"
                  width={1024}
                  height={641}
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
              Interfaz Real
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#131428] tracking-tight">
              Rápido desde que abres la aplicación
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            <div className="bg-white rounded-3xl sm:rounded-[2rem] border border-slate-200 p-4 sm:p-5 md:p-6 shadow-sm">
              <div className="rounded-2xl overflow-hidden border border-slate-200 mb-5">
                <Image
                  src="/pdf-studio-welcome.jpg"
                  alt="Pantalla de bienvenida de AREM PDF Studio"
                  width={1024}
                  height={650}
                  className="w-full h-auto object-cover"
                />
              </div>
              <h3 className="text-xl font-bold text-[#131428] mb-2">
                Inicio rápido y herramientas en un clic
              </h3>
              <p className="text-slate-600 text-sm font-medium leading-relaxed">
                Accede directo a abrir PDF, unir documentos, convertir imágenes PNG/JPG a PDF o transformar archivos de Office sin menús confusos ni distracciones.
              </p>
            </div>

            <div className="bg-white rounded-3xl sm:rounded-[2rem] border border-slate-200 p-4 sm:p-5 md:p-6 shadow-sm">
              <div className="rounded-2xl overflow-hidden border border-slate-200 mb-5">
                <Image
                  src="/pdf-studio-editor.jpg"
                  alt="Workspace de edición multi-pestaña en AREM PDF Studio"
                  width={1024}
                  height={641}
                  className="w-full h-auto object-cover"
                />
              </div>
              <h3 className="text-xl font-bold text-[#131428] mb-2">
                Ribbon por tareas, multi-pestaña y Drag & Drop
              </h3>
              <p className="text-slate-600 text-sm font-medium leading-relaxed">
                Trabaja múltiples documentos a la vez con Deshacer/Rehacer, reordenamiento de páginas arrastrando miniaturas, barra por 4 modos y cambio entre tema claro y oscuro.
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
              Capacidades Completas
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-[#131428] tracking-tight mb-4">
              Todo lo que tu operación necesita en un solo lugar
            </h2>
            <p className="text-slate-600 text-sm sm:text-base md:text-lg font-medium">
              Construido desde cero con tecnología nativa de alto rendimiento, sin depender de SDKs comerciales costosos ni servidores externos.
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

      {/* Interactive Pricing Plans */}
      <PdfStudioPricing />

      {/* Value Comparison (without naming competitors) */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
            <div className="text-[12px] tracking-[0.2em] uppercase text-[#0F62AC] font-bold mb-3">
              Comparativa de Inversión
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#131428] tracking-tight mb-4">
              ¿Por qué cambiar de una suite PDF tradicional por suscripción?
            </h2>
            <p className="text-slate-600 text-sm sm:text-base md:text-lg font-medium">
              Las suites PDF empresariales más conocidas suelen exigir rentas altas por usuario y almacenamiento en la nube. Con AREM PDF Studio recuperas el control de tus costos y de tu privacidad.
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
                      AREM PDF Studio
                    </span>
                    {row.arem}
                  </div>
                </div>
                <div className="rounded-2xl bg-slate-50 p-3.5 text-sm font-medium text-slate-600 flex items-start gap-2.5">
                  <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-0.5">
                      Suites tradicionales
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
                      <Sparkles className="w-4 h-4" /> AREM PDF Studio
                    </span>
                  </th>
                  <th className="p-5 text-sm font-bold text-slate-300">
                    Suites PDF tradicionales por suscripción
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white text-sm font-medium">
                {comparisonRows.map((row) => (
                  <tr key={row.feature} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-5 font-bold text-[#131428]">{row.feature}</td>
                    <td className="p-5 bg-[#0F62AC]/5 text-[#131428] font-semibold">
                      <span className="inline-flex items-center gap-2">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                        {row.arem}
                      </span>
                    </td>
                    <td className="p-5 text-slate-500">
                      <span className="inline-flex items-center gap-2">
                        <X className="w-4 h-4 text-rose-500 shrink-0" />
                        {row.traditional}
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
              Equipa a tu empresa hoy sin pagar rentas excesivas
            </h2>
            <p className="text-slate-300 text-sm sm:text-base md:text-lg font-medium">
              Agenda una demostración rápida en vivo o solicita tu paquete de licencias directamente por WhatsApp o llamada al{" "}
              <a href={TEL_HREF} className="text-white underline hover:text-[#3898EC]">
                {PHONE_DISPLAY}
              </a>
              .
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 pt-2">
              <a
                href={getWhatsAppUrl(
                  "Hola, quiero agendar una demo o contratar licencias de AREM PDF Studio."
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
                  También necesito software a medida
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
