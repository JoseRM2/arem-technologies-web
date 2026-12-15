import type { Metadata } from "next";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowLeft,
  LineChart,
  RefreshCw,
  Network,
  FileText,
  Layers,
  MessageCircle,
  ArrowRight,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Button } from "@/components/ui/button";
import { getWhatsAppUrl } from "@/lib/contact";

interface ServiceDetail {
  title: string;
  description: string;
  extras: Array<{ title: string; desc: string; icon: LucideIcon }>;
}

const serviceDetails: Record<string, ServiceDetail> = {
  auditoria: {
    title: "Auditoría y Analítica Operativa",
    description:
      "Diagnosticamos tu empresa con tecnología. Analizamos la percepción interna y externa de cada área o departamento para descubrir con exactitud dónde se encuentran los cuellos de botella, retrabajos y fricciones operativas.",
    extras: [
      {
        title: "Automatización de Facturación",
        desc: "Reducción del 90% del tiempo manual mediante OCR e integración directa con tu ERP.",
        icon: LineChart,
      },
      {
        title: "Extracción de Datos",
        desc: "Pipelines automatizados que eliminan la doble captura entre distintos sistemas operativos de tu empresa.",
        icon: RefreshCw,
      },
    ],
  },
  estandarizacion: {
    title: "Estandarización",
    description:
      "Orden antes del código. Mapeamos cada proceso paso a paso, creando manuales operativos claros. Sin estandarización, la automatización solo acelera el caos corporativo.",
    extras: [
      {
        title: "Mapeo de Flujos de Trabajo",
        desc: "Modelado visual de todas las operaciones interdependientes para eliminar redundancias y reprocesos.",
        icon: Network,
      },
      {
        title: "Documentación Técnica",
        desc: "Manuales operativos claros y actualizados que garantizan la viabilidad técnica antes de escribir una sola línea de código.",
        icon: FileText,
      },
    ],
  },
  desarrollo: {
    title: "Desarrollo a Medida",
    description:
      "Desarrollamos sistemas centralizados que se adaptan a la realidad de tu operación. Automatizamos procesos clave, control de asistencia por geocercas y herramientas internas diseñadas exclusivamente para cómo funciona tu negocio.",
    extras: [
      {
        title: "Dashboard Financiero B2B",
        desc: "Plataforma centralizada con analítica en tiempo real y reportería automatizada sin hojas de cálculo.",
        icon: LineChart,
      },
      {
        title: "ERP Operativo a Medida",
        desc: "Gestión de inventarios, procesos y envíos construida exactamente a la medida, sin pagar licencias genéricas.",
        icon: Layers,
      },
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(serviceDetails).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const detail = serviceDetails[slug];
  if (!detail) {
    return {
      title: "Servicio Especializado",
      alternates: {
        canonical: `/servicios/${slug}`,
      },
    };
  }
  return {
    title: detail.title,
    description: detail.description,
    alternates: {
      canonical: `/servicios/${slug}`,
    },
  };
}

export default async function ServicioPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;

  const detail = serviceDetails[resolvedParams.slug] || {
    title: resolvedParams.slug
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" "),
    description:
      "Este servicio forma parte fundamental de nuestra metodología de trabajo en AREM Technologies. Nos aseguramos de que cada paso esté diseñado para eliminar la fricción operativa y aumentar la eficiencia en tu empresa.",
    extras: [],
  };

  return (
    <main className="min-h-screen flex flex-col w-full bg-slate-50 selection:bg-[#0F62AC] selection:text-white">
      <Navbar hideLinks lightSurface />
      <section className="relative w-full flex-grow flex items-center justify-center pt-24 sm:pt-32 pb-16 px-4">
        <div className="max-w-4xl mx-auto w-full">
          <Link
            href="/"
            className="inline-flex items-center text-[#0F62AC] font-bold hover:underline mb-6 sm:mb-8 text-sm sm:text-base"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver al Inicio
          </Link>

          <div className="bg-white border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-3xl md:rounded-[2.5rem] p-6 sm:p-8 md:p-16">
            <div className="text-[12px] tracking-[0.2em] uppercase text-[#0F62AC] font-bold mb-4">
              Servicio Detallado
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-5xl font-sans font-bold text-[#131428] mb-6 sm:mb-8 tracking-tight">
              {detail.title}
            </h1>

            <div className="space-y-6 text-slate-600 text-sm sm:text-base md:text-lg leading-relaxed font-medium mb-10 sm:mb-12">
              <p>{detail.description}</p>
            </div>

            {detail.extras.length > 0 && (
              <div className="mb-12">
                <h2 className="text-xl font-bold text-[#131428] mb-6 border-b border-slate-100 pb-4">
                  Implementaciones Clave (Quick Wins)
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {detail.extras.map((extra, idx) => (
                    <div
                      key={idx}
                      className="bg-slate-50 border border-slate-100 p-6 rounded-2xl hover:shadow-md transition-shadow duration-300"
                    >
                      <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-[#0F62AC] mb-4">
                        <extra.icon className="w-6 h-6" />
                      </div>
                      <h3 className="font-bold text-[#131428] mb-2">{extra.title}</h3>
                      <p className="text-slate-500 text-sm font-medium leading-relaxed">
                        {extra.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-8 pt-8 border-t border-slate-100">
              <h2 className="text-xl font-bold text-[#131428] mb-4">
                ¿Listo para transformar tu operación?
              </h2>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <a
                  href={getWhatsAppUrl(
                    `Hola, me interesa información sobre el servicio de ${detail.title} en AREM Technologies.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto"
                >
                  <Button
                    size="lg"
                    className="bg-[#0F62AC] hover:bg-[#0A4B85] text-white font-bold h-12 sm:h-14 px-5 sm:px-8 rounded-xl transition-all shadow-md shadow-[#0F62AC]/20 w-full sm:w-auto text-sm sm:text-base cursor-pointer"
                  >
                    <MessageCircle className="w-5 h-5 mr-2 shrink-0" />
                    Hablar por WhatsApp
                  </Button>
                </a>
                <Link href="/auditoria" className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-slate-300 text-[#131428] hover:bg-slate-100 font-bold h-12 sm:h-14 px-5 sm:px-8 rounded-xl w-full sm:w-auto text-sm sm:text-base cursor-pointer"
                  >
                    Solicitar Auditoría Gratuita{" "}
                    <ArrowRight className="w-4 h-4 ml-2 shrink-0" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
