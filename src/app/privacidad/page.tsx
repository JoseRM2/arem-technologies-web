import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/sections/Footer";
import { PHONE_DISPLAY, TEL_HREF, getWhatsAppUrl } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Aviso de Privacidad",
  description:
    "Aviso de Privacidad Integral de AREM Technologies conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (México).",
  alternates: {
    canonical: "/privacidad",
  },
};

export default function PrivacidadPage() {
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
                Aviso de Privacidad Integral
              </h1>
              <p className="text-xs text-slate-400 mt-2">
                Última actualización: diciembre de 2026 · Guadalajara, Jalisco, México
              </p>
            </div>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#131428]">1. Responsable del tratamiento</h2>
              <p>
                <strong>AREM Technologies</strong>, con domicilio de operación en Guadalajara, Jalisco, México, es responsable del tratamiento y protección de los datos personales que nos proporciones a través de este sitio web, formularios de diagnóstico o comunicación directa vía telefónica y WhatsApp, en cumplimiento con la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP).
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#131428]">2. Datos personales recabados</h2>
              <p>
                Para atender solicitudes de auditoría, cotizaciones de desarrollo a medida o licenciamiento de software (como AREM PDF Studio), podremos recabar: nombre completo, empresa, correo electrónico, número telefónico o WhatsApp y descripción de tus requerimientos operativos. No recabamos datos personales sensibles a través de este sitio.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#131428]">3. Finalidades del tratamiento</h2>
              <p>Tus datos se utilizan exclusivamente para:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Contactarte para dar seguimiento a tu solicitud de información, demostración o cotización.</li>
                <li>Elaborar propuestas técnicas, diagnósticos operativos y emitir la facturación fiscal correspondiente (CFDI).</li>
                <li>Brindar soporte técnico y seguimiento sobre productos licenciados o proyectos contratados.</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#131428]">
                4. Privacidad en el uso de AREM PDF Studio (Zero-Cloud)
              </h2>
              <p>
                La aplicación de escritorio <strong>AREM PDF Studio</strong> opera de forma 100% local en el equipo del usuario. Los documentos PDF, imágenes, firmas, sellos o textos procesados dentro de la aplicación no se transmiten ni almacenan en servidores externos de AREM Technologies.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#131428]">
                5. Transferencia de datos y derechos ARCO
              </h2>
              <p>
                AREM Technologies no vende ni cede tus datos personales a terceros con fines publicitarios. Tienes derecho a Acceder, Rectificar, Cancelar u Oponerte al tratamiento de tus datos personales (Derechos ARCO), así como a revocar tu consentimiento, comunicándote directamente al teléfono{" "}
                <a href={TEL_HREF} className="text-[#0F62AC] font-semibold hover:underline">
                  {PHONE_DISPLAY}
                </a>{" "}
                o por{" "}
                <a
                  href={getWhatsAppUrl("Hola, quiero ejercer mis derechos ARCO respecto a mis datos personales.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0F62AC] font-semibold hover:underline"
                >
                  WhatsApp directo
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
