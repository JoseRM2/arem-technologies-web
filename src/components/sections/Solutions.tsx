"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Cloud, Server, Bot, CheckCircle2, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { getWhatsAppUrl } from "@/lib/contact";

const solutions = [
  {
    title: "SaaS Corporativo",
    description:
      "Plataformas en la nube escalables y seguras para conectar sucursales, equipos remotos y clientes en tiempo real.",
    examples: [
      "Portales de clientes y proveedores",
      "Control de personal y geocercas",
      "Dashboards financieros y operativos",
    ],
    icon: Cloud,
  },
  {
    title: "Desarrollo On-Premise y Escritorio",
    description:
      "Sistemas en infraestructura propia o software nativo 100% local para cumplir con estrictas normas de privacidad.",
    examples: [
      "Suites locales Zero-Cloud (como AREM PDF Studio)",
      "ERP interno sin rentas externas",
      "Despliegue en servidores privados de tu empresa",
    ],
    icon: Server,
  },
  {
    title: "Automatización & IA",
    description:
      "Agentes autónomos y pipelines inteligentes para eliminar capturas repetitivas y acelerar procesos documentales.",
    examples: [
      "Facturación OCR integrada con ERP",
      "Extracción automática de datos PDF/Excel",
      "Asistentes internos sobre tus propios documentos",
    ],
    icon: Bot,
  },
];

export function Solutions() {
  return (
    <section
      className="py-14 sm:py-20 md:py-28 flex items-center justify-center bg-white"
      id="soluciones"
    >
      <div className="max-w-7xl mx-auto px-4 w-full">
        <div className="flex flex-col gap-10 sm:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="space-y-6 sm:space-y-8 max-w-3xl mx-auto text-center"
          >
            <div>
              <div className="text-[12px] tracking-[0.2em] uppercase text-[#0F62AC] font-bold mb-3 sm:mb-4">
                Arquitectura a Medida
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold text-[#131428] leading-[1.1] tracking-tight">
                Modelos Flexibles
              </h2>
            </div>
            <p className="text-slate-500 text-base sm:text-lg md:text-xl leading-relaxed font-sans font-medium">
              Entendemos que cada organización tiene un nivel de madurez diferente. Diseñamos e implementamos arquitecturas que se adaptan a su realidad.
            </p>
            <ul className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center justify-center mx-auto w-fit gap-3 sm:gap-8 text-slate-700 font-sans font-semibold text-sm sm:text-base md:text-lg text-left">
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#0F62AC] shrink-0" />
                Arquitectura escalable a medida
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#0F62AC] shrink-0" />
                Seguridad de grado corporativo
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#0F62AC] shrink-0" />
                Soporte continuo
              </li>
            </ul>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 w-full">
            {solutions.map((solution, index) => (
              <div key={index} className="h-full">
                <Card className="bg-slate-50/70 border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 rounded-3xl sm:rounded-[2rem] p-1 sm:p-2 h-full flex flex-col justify-between">
                  <div>
                    <CardHeader className="flex flex-col items-start gap-4 p-5 sm:p-6 pb-3">
                      <div className="p-3 bg-white rounded-2xl shadow-sm text-[#0F62AC]">
                        <solution.icon className="w-6 h-6 stroke-[2]" />
                      </div>
                      <CardTitle className="text-xl font-sans font-bold text-[#131428]">
                        {solution.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6 pt-0 space-y-5">
                      <p className="text-slate-500 text-sm md:text-base font-sans font-medium leading-relaxed">
                        {solution.description}
                      </p>
                      <ul className="space-y-2 border-t border-slate-200/70 pt-4">
                        {solution.examples.map((ex) => (
                          <li
                            key={ex}
                            className="flex items-start gap-2 text-xs md:text-sm font-medium text-slate-700"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#0F62AC] mt-0.5 shrink-0" />
                            <span>{ex}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </div>
                  <div className="px-6 pb-6">
                    <a
                      href={getWhatsAppUrl(
                        `Hola, me interesa cotizar una solución de ${solution.title} con AREM Technologies.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#0F62AC] hover:text-[#0A4B85] transition-colors"
                    >
                      Cotizar por WhatsApp <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
