import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/sections/Footer";
import { PHONE_DISPLAY, TEL_HREF } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Términos y Condiciones",
  description:
    "Términos y condiciones de uso del sitio web, servicios de desarrollo y licenciamiento de software de AREM Technologies en Guadalajara, Jalisco, México.",
  alternates: {
    canonical: "/terminos",
  },
};

export default function TerminosPage() {
  return (
    <main className="min-h-screen flex flex-col w-full bg-slate-50 selection:bg-[#0F62AC] selection:text-white">
      <Navbar hideLinks lightSurface />
      <section className="relative w-full flex-grow pt-24 sm:pt-32 pb-16 px-4">
        <div className="max-w-4xl mx-auto w-full">
          <Link
            href="/"
            className="inline-flex items-center text-[#0F62AC] font-bold hover:underline mb-6 sm:mb-8 text-sm sm:text-base"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver al Inicio
          </Link>

          <article className="bg-white border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-3xl md:rounded-[2.5rem] p-6 sm:p-8 md:p-14 space-y-6 text-slate-600 text-sm md:text-base leading-relaxed">
            <div>
              <div className="text-[12px] tracking-[0.2em] uppercase text-[#0F62AC] font-bold mb-3">
                Documentación Legal
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#131428] tracking-tight">
                Términos y Condiciones
              </h1>
              <p className="text-xs text-slate-400 mt-2">
                Última actualización: diciembre de 2026 · Guadalajara, Jalisco, México
              </p>
            </div>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#131428]">1. Uso del sitio web</h2>
              <p>
                El presente sitio web tiene como finalidad presentar los servicios de consultoría, auditoría operativa, desarrollo de software a medida y productos propios de <strong>AREM Technologies</strong>. La información publicada es de carácter informativo y no constituye un contrato vinculante hasta la aceptación formal de una propuesta comercial o orden de licencia.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#131428]">
                2. Licenciamiento de AREM PDF Studio
              </h2>
              <ul className="list-disc pl-5 space-y-1">
                <li>
                  <strong>Modalidades:</strong> Las licencias se comercializan en esquemas mensual, anual (equivalente a 10 mensualidades) o licencia perpetua por número determinado de equipos (1, 5, 10 o cotización corporativa superior a 30 equipos).
                </li>
                <li>
                  <strong>Precios e impuestos:</strong> Todos los precios publicados están expresados en pesos mexicanos (MXN) más el Impuesto al Valor Agregado (IVA) aplicable en México.
                </li>
                <li>
                  <strong>Uso permitido:</strong> Cada licencia autoriza la instalación y uso en la cantidad de equipos contratados dentro de la organización titular, quedando prohibida su reventa, redistribución o ingeniería inversa no autorizada.
                </li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#131428]">
                3. Servicios de desarrollo a medida y auditoría
              </h2>
              <p>
                La auditoría inicial gratuita comprende una evaluación preliminar de oportunidades de automatización y no obliga a la contratación posterior. Los alcances, entregables, propiedad intelectual, acuerdos de confidencialidad (NDA), plazos y condiciones de pago de proyectos a la medida se establecerán por escrito en el contrato o cotización específica aceptada por el cliente.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#131428]">4. Propiedad intelectual</h2>
              <p>
                Las marcas, logotipos, interfaces, código fuente de productos propios (incluyendo AREM PDF Studio) y contenidos gráficos de este sitio son propiedad de AREM Technologies.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#131428]">5. Legislación aplicable y contacto</h2>
              <p>
                Para la interpretación y cumplimiento de los presentes términos serán aplicables las leyes vigentes en los Estados Unidos Mexicanos y la jurisdicción de los tribunales competentes en Guadalajara, Jalisco. Para cualquier aclaración puedes comunicarte al{" "}
                <a href={TEL_HREF} className="text-[#0F62AC] font-semibold hover:underline">
                  {PHONE_DISPLAY}
                </a>
                .
              </p>
            </section>
          </article>
        </div>
      </section>
      <Footer />
    </main>
  );
}
