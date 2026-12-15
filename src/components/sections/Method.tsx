"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  FileSpreadsheet,
  MessageCircle,
  Rocket,
  SearchCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { getWhatsAppUrl } from "@/lib/contact";

const steps = [
  {
    number: "01",
    title: "Diagnóstico Rápido (Sin Costo)",
    description:
      "Escuchamos tu operación y detectamos dónde se pierde tiempo, dinero o control por trabajo manual y retrabajos.",
    deliverable: "Mapa inicial de oportunidades",
    icon: SearchCheck,
  },
  {
    number: "02",
    title: "Estandarización y Diseño",
    description:
      "Aplicamos el principio de orden antes del código: definimos flujos claros, reglas de negocio y alcance antes de desarrollar o automatizar.",
    deliverable: "Arquitectura y alcance claro",
    icon: FileSpreadsheet,
  },
  {
    number: "03",
    title: "Implementación Ágil",
    description:
      "Activamos nuestros productos adaptados a tu operación o desarrollamos tu software e IA a medida con entregas visibles cada 2 semanas.",
    deliverable: "Avances funcionales continuos",
    icon: Code2,
  },
  {
    number: "04",
    title: "Despliegue y Evolución",
    description:
      "Ponemos el sistema en marcha en tu nube o equipos, capacitamos a tu personal y te acompañamos con soporte directo.",
    deliverable: "Operación en vivo y soporte",
    icon: Rocket,
  },
];

export function Method() {
  return (
    <section className="py-14 sm:py-20 md:py-28 bg-slate-50" id="metodo">
      <div className="max-w-7xl mx-auto px-4 w-full">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 sm:mb-14 max-w-3xl mx-auto"
        >
          <div className="text-[12px] tracking-[0.2em] uppercase text-[#0F62AC] font-bold mb-3 sm:mb-4">
            Metodología
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold text-[#131428] mb-4 sm:mb-5 tracking-tight">
            Cómo Trabajamos
          </h2>
          <p className="text-slate-600 text-base sm:text-lg font-sans font-medium leading-relaxed">
            De la fricción operativa a resultados medibles, con un proceso transparente desde la primera conversación hasta la puesta en marcha.
          </p>
        </motion.div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-10">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="bg-white border border-slate-200/80 rounded-3xl sm:rounded-[2rem] p-5 sm:p-7 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-[#0F62AC]/10 text-[#0F62AC] flex items-center justify-center">
                    <step.icon className="w-6 h-6" />
                  </div>
                  <span className="text-3xl font-extrabold text-slate-200 tracking-tighter">
                    {step.number}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#131428] mb-3 leading-snug">
                  {step.title}
                </h3>
                <p className="text-slate-600 text-sm font-medium leading-relaxed mb-6">
                  {step.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-bold text-[#0F62AC]">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{step.deliverable}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Compact CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden bg-[#131428] rounded-3xl md:rounded-[2.5rem] p-6 sm:p-8 md:p-10 shadow-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
        >
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-64 h-64 bg-[#0F62AC] rounded-full blur-[100px] opacity-25 pointer-events-none"></div>

          <div className="relative z-10 max-w-2xl">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight mb-2">
              ¿Listo para dar el primer paso sin compromiso?
            </h3>
            <p className="text-slate-300 text-sm md:text-base font-medium">
              Inicia con un diagnóstico gratuito de tus procesos o escríbenos directo para activar cualquiera de nuestros productos.
            </p>
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row gap-3 w-full lg:w-auto shrink-0">
            <Link href="/auditoria" className="w-full sm:w-auto">
              <Button
                size="lg"
                className="w-full sm:w-auto bg-[#0F62AC] hover:bg-[#0A4B85] text-white font-semibold h-12 sm:h-13 px-5 sm:px-7 text-sm sm:text-base rounded-full shadow-lg shadow-[#0F62AC]/25 cursor-pointer"
              >
                Solicitar Auditoría Gratuita <ArrowRight className="ml-2 w-4 h-4 shrink-0" />
              </Button>
            </Link>
            <a
              href={getWhatsAppUrl(
                "Hola, quiero platicar sobre cómo iniciar un proyecto o activar un producto con AREM Technologies."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto"
            >
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto border-white/20 bg-white/5 text-white hover:bg-white/15 hover:text-white font-semibold h-12 sm:h-13 px-5 sm:px-7 text-sm sm:text-base rounded-full cursor-pointer"
              >
                <MessageCircle className="mr-2 w-4 h-4 text-[#25D366] shrink-0" />
                Hablar por WhatsApp
              </Button>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
