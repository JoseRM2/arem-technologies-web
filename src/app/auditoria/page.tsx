import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/sections/Footer";
import { AuditForm } from "@/components/sections/AuditForm";

export const metadata: Metadata = {
  title: "Auditoría Gratuita de Procesos y Automatización",
  description:
    "Solicita un diagnóstico operativo inicial sin costo ni compromiso con AREM Technologies para detectar cuellos de botella y oportunidades de automatización.",
  alternates: {
    canonical: "/auditoria",
  },
};

const auditSteps = [
  {
    step: "1. Sesión de 20 minutos",
    desc: "Revisamos cómo opera tu equipo hoy y dónde se pierde más tiempo manual.",
  },
  {
    step: "2. Mapa de cuellos de botella",
    desc: "Detectamos retrabajos, capturas duplicadas y puntos críticos de control.",
  },
  {
    step: "3. Propuesta de ahorro",
    desc: "Te entregamos una ruta clara de solución y estimación sin compromiso.",
  },
];

export default function AuditoriaPage() {
  return (
    <main className="min-h-screen flex flex-col w-full bg-[#131428] selection:bg-[#0F62AC] selection:text-white">
      <Navbar hideLinks />
      <section className="relative w-full flex-grow flex items-center justify-center pt-24 sm:pt-32 pb-16 px-4">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:32px_32px]"></div>
          <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[500px] w-[500px] rounded-full bg-[#0F62AC] opacity-20 blur-[150px]"></div>
        </div>

        <div className="max-w-3xl mx-auto w-full relative z-10">
          <Link
            href="/"
            className="inline-flex items-center text-white text-sm font-bold hover:bg-white/15 mb-6 sm:mb-8 bg-white/10 px-4 py-2 rounded-full backdrop-blur-md transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver al Inicio
          </Link>

          <div className="w-full bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl md:rounded-[2.5rem] p-5 sm:p-8 md:p-12 text-center">
            <h1 className="text-2xl sm:text-3xl md:text-5xl font-sans font-bold text-white mb-4 sm:mb-5 tracking-tight">
              Inicia tu <span className="text-[#3898EC]">Auditoría Gratuita</span>
            </h1>
            <p className="text-slate-300 text-sm sm:text-base md:text-lg mb-7 sm:mb-8">
              Descubre los cuellos de botella en tu operación actual y encuentra oportunidades inmediatas de ahorro mediante automatización y software a medida.
            </p>

            {/* 3-Step Value Breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left mb-10">
              {auditSteps.map((item) => (
                <div
                  key={item.step}
                  className="bg-white/5 border border-white/10 rounded-2xl p-4"
                >
                  <div className="flex items-center gap-2 text-white font-bold text-sm mb-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#3898EC] shrink-0" />
                    <span>{item.step}</span>
                  </div>
                  <p className="text-slate-300 text-xs leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            <AuditForm />
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
