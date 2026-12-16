import Image from "next/image";
import Link from "next/link";
import { Phone, MessageCircle } from "lucide-react";
import { PHONE_DISPLAY, TEL_HREF, getWhatsAppUrl } from "@/lib/contact";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#131428] pt-14 md:pt-20 pb-24 md:pb-8">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 mb-10 md:mb-16">
          <div className="col-span-1 md:col-span-2 space-y-4 sm:space-y-6">
            <Link href="/" className="flex items-center gap-3 sm:gap-3.5 w-fit hover:opacity-90 transition-opacity">
              <Image
                src="/arem-symbol-white.png"
                alt="Símbolo AREM Technologies"
                width={52}
                height={52}
                className="w-10 h-10 md:w-12 md:h-12 object-contain shrink-0"
              />
              <div className="flex flex-col items-start justify-center">
                <span className="font-extrabold text-[34px] md:text-[46px] leading-none tracking-tighter text-white">
                  AREM
                </span>
                <span className="font-bold text-[9px] md:text-[10px] leading-[1] tracking-[0.25em] uppercase text-slate-400 ml-[2px] mt-[2px]">
                  Technologies
                </span>
              </div>
            </Link>
            <p className="text-slate-400 text-sm font-medium max-w-sm leading-relaxed mt-4">
              Creamos soluciones de software a medida, automatización e inteligencia artificial que impulsan el futuro operativo de tu empresa, junto con herramientas locales como AREM PDF Studio.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Explorar</h4>
            <div className="flex flex-col gap-3 text-sm font-sans font-medium text-slate-400">
              <Link href="/#productos" className="hover:text-white transition-colors">
                Productos
              </Link>
              <Link
                href="/productos/pdf-studio"
                className="hover:text-[#5bb0ff] text-slate-300 transition-colors"
              >
                AREM PDF Studio
              </Link>
              <Link
                href="/productos/manejo-de-personal"
                className="hover:text-[#5bb0ff] text-slate-300 transition-colors"
              >
                WorkDesk (Personal)
              </Link>
              <Link
                href="/productos/encuestas-a-medida"
                className="hover:text-[#5bb0ff] text-slate-300 transition-colors"
              >
                Metrical Desk (Diagnóstico)
              </Link>
              <Link href="/#metodo" className="hover:text-white transition-colors">
                Método
              </Link>
              <Link href="/#soluciones" className="hover:text-white transition-colors">
                Soluciones
              </Link>
              <Link href="/#valores" className="hover:text-white transition-colors">
                Valores
              </Link>
              <Link href="/#faq" className="hover:text-white transition-colors">
                Preguntas Frecuentes
              </Link>
              <Link href="/auditoria" className="hover:text-white transition-colors">
                Auditoría Gratuita
              </Link>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Contacto Directo</h4>
            <div className="flex flex-col gap-4 text-sm font-sans font-medium text-slate-400">
              <a
                href={TEL_HREF}
                className="hover:text-white transition-colors flex items-center gap-2"
              >
                <Phone className="w-4 h-4 shrink-0" />
                {PHONE_DISPLAY}
              </a>
              <a
                href={getWhatsAppUrl(
                  "Hola, me interesa conocer más sobre los servicios de AREM Technologies."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-emerald-400 transition-colors flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                WhatsApp Directo
              </a>
              <p className="leading-relaxed">
                Guadalajara, Jalisco
                <br />
                México
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-sans font-medium text-slate-500">
          <p>© {currentYear} AREM Technologies. Todos los derechos reservados.</p>
          <div className="flex gap-6">
            <Link href="/privacidad" className="hover:text-slate-300 transition-colors">
              Aviso de Privacidad
            </Link>
            <Link href="/terminos" className="hover:text-slate-300 transition-colors">
              Términos y Condiciones
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
