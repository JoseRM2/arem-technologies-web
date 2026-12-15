"use client";

import { useActionState } from "react";
import { Loader2, Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { sendAuditEmail } from "@/app/actions/sendEmail";
import { PHONE_DISPLAY, TEL_HREF, getWhatsAppUrl } from "@/lib/contact";

export function AuditForm() {
  const [state, formAction, isPending] = useActionState(sendAuditEmail, null);

  return (
    <>
      {state?.success ? (
        <div className="bg-emerald-900/40 border border-emerald-500/30 text-emerald-100 rounded-2xl p-8 text-center max-w-xl mx-auto backdrop-blur-sm space-y-4">
          <h4 className="font-bold text-xl">¡Solicitud recibida con éxito!</h4>
          <p className="text-emerald-200/80 text-sm md:text-base">
            Hemos registrado tu solicitud de auditoría. Uno de nuestros consultores analizará tu caso y se pondrá en contacto contigo muy pronto.
          </p>
          <a
            href={getWhatsAppUrl(
              "Hola, acabo de enviar mi solicitud de auditoría en la página de AREM Technologies."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold px-5 py-2.5 rounded-full text-sm transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Acelerar respuesta por WhatsApp
          </a>
        </div>
      ) : (
        <form action={formAction} className="flex flex-col gap-5 text-left">
          {state?.error && (
            <div className="bg-red-900/40 border border-red-500/30 text-red-200 px-4 py-3 rounded-xl text-sm font-medium backdrop-blur-sm">
              {state.error}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-sm font-bold text-slate-300">
                Nombre
              </label>
              <input
                name="name"
                id="name"
                required
                type="text"
                className="bg-slate-900/50 border border-white/10 text-white text-base focus:ring-1 focus:ring-[#0F62AC] focus:border-[#0F62AC] rounded-xl h-12 sm:h-14 px-4 outline-none transition-all"
                placeholder="Tu nombre"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="company" className="text-sm font-bold text-slate-300">
                Empresa
              </label>
              <input
                name="company"
                id="company"
                required
                type="text"
                className="bg-slate-900/50 border border-white/10 text-white text-base focus:ring-1 focus:ring-[#0F62AC] focus:border-[#0F62AC] rounded-xl h-12 sm:h-14 px-4 outline-none transition-all"
                placeholder="Nombre de tu empresa"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="flex flex-col gap-2">
              <label htmlFor="phone" className="text-sm font-bold text-slate-300">
                Teléfono / WhatsApp
              </label>
              <input
                name="phone"
                id="phone"
                type="tel"
                className="bg-slate-900/50 border border-white/10 text-white text-base focus:ring-1 focus:ring-[#0F62AC] focus:border-[#0F62AC] rounded-xl h-12 sm:h-14 px-4 outline-none transition-all"
                placeholder="Ej. 56 6755 3250"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-sm font-bold text-slate-300">
                Correo Electrónico
              </label>
              <input
                name="email"
                id="email"
                required
                type="email"
                className="bg-slate-900/50 border border-white/10 text-white text-base focus:ring-1 focus:ring-[#0F62AC] focus:border-[#0F62AC] rounded-xl h-12 sm:h-14 px-4 outline-none transition-all"
                placeholder="ejemplo@empresa.com"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="challenge" className="text-sm font-bold text-slate-300">
              Principal desafío operativo
            </label>
            <textarea
              name="challenge"
              id="challenge"
              required
              className="bg-slate-900/50 border border-white/10 text-white text-base focus:ring-1 focus:ring-[#0F62AC] focus:border-[#0F62AC] rounded-xl min-h-[120px] p-4 outline-none transition-all resize-none"
              placeholder="¿Qué procesos te toman más tiempo manual hoy en día?"
            ></textarea>
          </div>
          <Button
            size="lg"
            type="submit"
            disabled={isPending}
            className="w-full bg-[#0F62AC] hover:bg-[#0A4B85] text-white font-bold h-12 sm:h-14 rounded-xl mt-2 text-sm sm:text-base cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isPending ? (
              <span className="flex items-center justify-center">
                <Loader2 className="w-5 h-5 mr-2 animate-spin" /> Procesando solicitud...
              </span>
            ) : (
              "Solicitar Análisis Gratuito"
            )}
          </Button>
        </form>
      )}

      <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-center gap-3 text-sm text-slate-300">
        <span className="flex items-center gap-2">
          <Phone className="w-4 h-4 text-[#0F62AC]" />
          ¿Prefieres contacto directo?
        </span>
        <div className="flex items-center gap-4 font-semibold">
          <a href={TEL_HREF} className="text-white hover:text-[#3b9bf0] transition-colors">
            {PHONE_DISPLAY}
          </a>
          <span className="text-slate-600">·</span>
          <a
            href={getWhatsAppUrl(
              "Hola, quiero solicitar una auditoría con AREM Technologies."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-400 hover:text-emerald-300 transition-colors"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
