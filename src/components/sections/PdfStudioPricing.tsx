"use client";

import { useState } from "react";
import { CheckCircle2, MessageCircle, Building2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getWhatsAppUrl } from "@/lib/contact";

type BillingCycle = "mensual" | "anual" | "perpetua";

interface PlanItem {
  id: string;
  name: string;
  subtitle: string;
  seats: string;
  popular?: boolean;
  prices: Record<
    BillingCycle,
    { amount: string; period: string; note: string }
  >;
  features: string[];
}

const plans: PlanItem[] = [
  {
    id: "individual",
    name: "Individual",
    subtitle: "Para profesionistas y consultores independientes",
    seats: "1 equipo",
    prices: {
      mensual: {
        amount: "$150",
        period: "MXN + IVA / mes",
        note: "Facturación mensual flexible",
      },
      anual: {
        amount: "$1,500",
        period: "MXN + IVA / año",
        note: "Ahorras 2 meses ($125/mes equivalente)",
      },
      perpetua: {
        amount: "$4,500",
        period: "MXN + IVA pago único",
        note: "Sin rentas mensuales ni renovaciones",
      },
    },
    features: [
      "Edición directa de texto WYSIWYG y párrafos",
      "Censura forense irreversible y cifrado AES-256",
      "OCR offline (español/inglés) y compresión",
      "Firmas, sellos, marcas de agua y formularios",
      "Conversión Office ↔ PDF, Word (.docx), CSV e imágenes",
    ],
  },
  {
    id: "pyme",
    name: "PyME",
    subtitle: "Ideal para despachos, áreas administrativas y equipos",
    seats: "5 equipos",
    popular: true,
    prices: {
      mensual: {
        amount: "$600",
        period: "MXN + IVA / mes",
        note: "Equivale a $120 + IVA por equipo al mes",
      },
      anual: {
        amount: "$6,000",
        period: "MXN + IVA / año",
        note: "Ahorras 2 meses ($100/equipo al mes)",
      },
      perpetua: {
        amount: "$18,000",
        period: "MXN + IVA pago único",
        note: "Propiedad definitiva para 5 estaciones",
      },
    },
    features: [
      "Todo lo incluido en el plan Individual para 5 equipos",
      "Operación 100% offline sin subir datos a la nube",
      "Comparador visual y de texto entre versiones",
      "Activos locales compartibles (sellos y plantillas)",
      "Soporte prioritario directo por WhatsApp",
    ],
  },
  {
    id: "empresa",
    name: "Empresa",
    subtitle: "Para organizaciones con alto volumen documental",
    seats: "10 equipos",
    prices: {
      mensual: {
        amount: "$1,000",
        period: "MXN + IVA / mes",
        note: "Equivale a $100 + IVA por equipo al mes",
      },
      anual: {
        amount: "$10,000",
        period: "MXN + IVA / año",
        note: "Ahorras 2 meses ($83.33/equipo al mes)",
      },
      perpetua: {
        amount: "$30,000",
        period: "MXN + IVA pago único",
        note: "Licenciamiento definitivo para 10 equipos",
      },
    },
    features: [
      "Todo lo incluido en PyME para 10 equipos",
      "Control estricto de privacidad Zero-Cloud (NDA ready)",
      "Acompañamiento de instalación y onboarding inicial",
      "Facturación fiscal en México (CFDI)",
      "Atención directa de ingeniería por WhatsApp",
    ],
  },
];

const billingOptions: Array<{
  id: BillingCycle;
  label: string;
  badge?: string;
}> = [
  { id: "mensual", label: "Mensual" },
  { id: "anual", label: "Anual", badge: "Ahorras 2 meses" },
  { id: "perpetua", label: "Licencia Perpetua" },
];

export function PdfStudioPricing() {
  const [cycle, setCycle] = useState<BillingCycle>("anual");

  return (
    <section className="py-14 sm:py-20 md:py-24 bg-slate-50" id="planes">
      <div className="max-w-7xl mx-auto px-4 w-full">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="text-[12px] tracking-[0.2em] uppercase text-[#0F62AC] font-bold mb-3 sm:mb-4">
            Licenciamiento Transparente
          </div>
          <h2 className="text-3xl md:text-5xl font-sans font-bold text-[#131428] mb-4 sm:mb-5 tracking-tight">
            Elige cómo licenciar tu equipo
          </h2>
          <p className="text-slate-600 text-sm sm:text-base md:text-lg font-medium leading-relaxed">
            Precios claros en pesos mexicanos (MXN + IVA), sin letras chiquitas ni suscripciones infladas. Escoge pago mensual, anual con 2 meses gratis o licencia perpetua.
          </p>

          {/* Billing Toggle */}
          <div className="grid grid-cols-3 sm:inline-flex items-stretch sm:items-center justify-center gap-1.5 sm:gap-2 bg-white p-1.5 sm:p-2 rounded-2xl sm:rounded-full border border-slate-200 shadow-sm mt-6 sm:mt-8 w-full sm:w-auto">
            {billingOptions.map((option) => {
              const active = cycle === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setCycle(option.id)}
                  className={`px-2 sm:px-5 py-2.5 rounded-xl sm:rounded-full text-xs sm:text-sm font-bold transition-all inline-flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 cursor-pointer ${
                    active
                      ? "bg-[#131428] text-white shadow-md"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  <span>{option.label}</span>
                  {option.badge && (
                    <span
                      className={`text-[9px] sm:text-[10px] uppercase tracking-wider px-1.5 sm:px-2 py-0.5 rounded-full font-bold leading-none ${
                        active
                          ? "bg-[#0F62AC] text-white"
                          : "bg-emerald-100 text-emerald-700"
                      }`}
                    >
                      {option.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-6 items-stretch">
          {plans.map((plan) => {
            const current = plan.prices[cycle];
            const waText = `Hola, me interesa cotizar la licencia ${plan.name} (${plan.seats}) de AREM PDF Studio en modalidad ${cycle}.`;

            return (
              <div
                key={plan.id}
                className={`relative rounded-3xl sm:rounded-[2.25rem] p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                  plan.popular
                    ? "bg-[#131428] text-white border-2 border-[#0F62AC] shadow-2xl shadow-[#0F62AC]/15"
                    : "bg-white text-[#131428] border border-slate-200 shadow-sm hover:shadow-lg"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 bg-[#0F62AC] text-white text-xs font-bold uppercase tracking-wider px-4 py-1 rounded-full shadow-md">
                    <Sparkles className="w-3.5 h-3.5" /> Más popular
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3 className="text-2xl font-bold">{plan.name}</h3>
                    <span
                      className={`text-xs font-bold px-3 py-1 rounded-full ${
                        plan.popular
                          ? "bg-white/10 text-blue-200"
                          : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {plan.seats}
                    </span>
                  </div>
                  <p
                    className={`text-sm font-medium mb-6 ${
                      plan.popular ? "text-slate-300" : "text-slate-500"
                    }`}
                  >
                    {plan.subtitle}
                  </p>

                  {/* Price */}
                  <div className="pb-6 mb-6 border-b border-current/10">
                    <div className="flex items-baseline gap-2 flex-wrap">
                      <span className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
                        {current.amount}
                      </span>
                      <span
                        className={`text-sm font-semibold ${
                          plan.popular ? "text-slate-300" : "text-slate-500"
                        }`}
                      >
                        {current.period}
                      </span>
                    </div>
                    <p
                      className={`text-xs font-semibold mt-2 ${
                        plan.popular ? "text-[#5bb0ff]" : "text-[#0F62AC]"
                      }`}
                    >
                      {current.note}
                    </p>

                    {/* All three modalities summary */}
                    <div
                      className={`mt-4 pt-3 border-t border-current/10 text-xs space-y-1 ${
                        plan.popular ? "text-slate-300" : "text-slate-500"
                      }`}
                    >
                      <div>
                        Mensual: <strong>{plan.prices.mensual.amount}</strong> + IVA · Anual:{" "}
                        <strong>{plan.prices.anual.amount}</strong> + IVA
                      </div>
                      <div>
                        Licencia perpetua: <strong>{plan.prices.perpetua.amount}</strong> + IVA
                      </div>
                    </div>
                  </div>

                  {/* Features */}
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-3 text-sm font-medium">
                        <CheckCircle2
                          className={`w-4 h-4 mt-0.5 shrink-0 ${
                            plan.popular ? "text-[#3898EC]" : "text-[#0F62AC]"
                          }`}
                        />
                        <span className={plan.popular ? "text-slate-200" : "text-slate-600"}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={getWhatsAppUrl(waText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full"
                >
                  <Button
                    size="lg"
                    className={`w-full h-12 sm:h-13 rounded-2xl font-bold text-sm cursor-pointer transition-all ${
                      plan.popular
                        ? "bg-[#0F62AC] hover:bg-[#0A4B85] text-white shadow-lg shadow-[#0F62AC]/25"
                        : "bg-[#131428] hover:bg-[#1d1f3d] text-white"
                    }`}
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Solicitar licencia {plan.name}
                  </Button>
                </a>
              </div>
            );
          })}
        </div>

        {/* +30 Licenses Banner */}
        <div className="mt-10 bg-white border border-slate-200 rounded-[2rem] p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#0F62AC]/10 text-[#0F62AC] flex items-center justify-center shrink-0">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg md:text-xl font-bold text-[#131428]">
                ¿Necesitas más de 30 licencias para tu corporativo?
              </h3>
              <p className="text-slate-600 text-sm md:text-base font-medium mt-1">
                Preparamos cotizaciones por volumen a la medida, despliegue masivo y condiciones especiales para tu empresa.
              </p>
            </div>
          </div>
          <a
            href={getWhatsAppUrl(
              "Hola, necesito cotizar más de 30 licencias corporativas de AREM PDF Studio."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 w-full md:w-auto"
          >
            <Button
              size="lg"
              className="w-full md:w-auto bg-[#0F62AC] hover:bg-[#0A4B85] text-white font-bold rounded-xl h-12 px-6 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Cotizar +30 licencias
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}
