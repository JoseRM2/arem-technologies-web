"use client";

import { useState } from "react";
import { ChevronDown, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getWhatsAppUrl } from "@/lib/contact";

const faqs = [
  {
    question: "¿Qué incluye exactamente la Auditoría Inicial Gratuita?",
    answer:
      "Consiste en una sesión breve (20 a 30 minutos) o análisis inicial donde identificamos tus principales cuellos de botella operativos, tareas repetitivas y oportunidades de ahorro, entregándote un panorama claro de solución y estimación de inversión sin compromiso.",
  },
  {
    question: "¿Cómo funciona el licenciamiento de AREM PDF Studio?",
    answer:
      "Puedes elegir pago mensual, anual (ahorrando 2 meses) o licencia perpetua de pago único. Contamos con paquetes Individual (1 equipo), PyME (5 equipos), Empresa (10 equipos) y cotizaciones especiales a partir de 30 licencias, con facturación fiscal en México (CFDI).",
  },
  {
    question: "¿AREM PDF Studio sube mis documentos a internet o a la nube?",
    answer:
      "No. Funciona de forma 100% local (Zero-Cloud) en tu computadora. Tanto la edición de texto, como el OCR offline, el cifrado AES-256 y la censura forense se ejecutan directamente en tu equipo, protegiendo contratos, nóminas y datos confidenciales.",
  },
  {
    question: "¿En cuánto tiempo se entrega un proyecto de software o automatización a medida?",
    answer:
      "Automatizaciones puntuales o integraciones pueden estar operando en 2 a 4 semanas. Plataformas corporativas completas o ERPs a medida se trabajan por etapas entregables cada 2 semanas para que veas avances reales desde el inicio.",
  },
  {
    question: "¿Atienden solo en Guadalajara o en todo México?",
    answer:
      "Operamos desde Guadalajara, Jalisco, con atención presencial en la zona metropolitana y despliegue remoto en todo México y el extranjero.",
  },
  {
    question: "¿Cómo garantizan la confidencialidad y propiedad de nuestros sistemas?",
    answer:
      "Firmamos acuerdos de confidencialidad (NDA) cuando el proyecto lo requiere, definimos arquitectura y entregables por contrato y en desarrollos a la medida el código y la operación quedan adaptados a tus reglas de negocio.",
  },
];

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-14 sm:py-20 md:py-24 bg-white" id="faq">
      <div className="max-w-4xl mx-auto px-4 w-full">
        <div className="text-center mb-10 sm:mb-12">
          <div className="text-[12px] tracking-[0.2em] uppercase text-[#0F62AC] font-bold mb-3 sm:mb-4">
            Resuelve tus dudas
          </div>
          <h2 className="text-3xl md:text-5xl font-sans font-bold text-[#131428] mb-3 sm:mb-4 tracking-tight">
            Preguntas Frecuentes
          </h2>
          <p className="text-slate-600 text-base md:text-lg font-medium max-w-2xl mx-auto">
            Claridad desde el primer contacto sobre nuestra forma de trabajo, tiempos y licenciamiento.
          </p>
        </div>

        <div className="space-y-3 sm:space-y-4">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className={`rounded-2xl border transition-all duration-200 ${
                  isOpen
                    ? "border-[#0F62AC]/40 bg-slate-50/70 shadow-sm"
                    : "border-slate-200 bg-white hover:border-slate-300"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-4 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="font-bold text-[#131428] text-sm sm:text-base md:text-lg">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#0F62AC] shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 sm:px-6 pb-4 sm:pb-5 text-slate-600 text-sm md:text-base font-medium leading-relaxed">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 sm:mt-10 text-center">
          <a
            href={getWhatsAppUrl(
              "Hola, tengo una duda sobre los servicios o licencias de AREM Technologies."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block w-full sm:w-auto"
          >
            <Button
              size="lg"
              className="w-full sm:w-auto bg-[#131428] hover:bg-[#1e2040] text-white font-semibold rounded-full px-5 sm:px-8 h-auto min-h-12 py-3 text-sm sm:text-base cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 mr-2 text-[#25D366] shrink-0" />
              ¿Tienes otra pregunta? Escríbenos por WhatsApp
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}
