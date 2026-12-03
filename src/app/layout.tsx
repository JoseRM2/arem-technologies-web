import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import ScrollToTop from "@/components/ui/ScrollToTop";
import WhatsAppFloat from "@/components/ui/WhatsAppFloat";
import { SITE_URL } from "@/lib/contact";

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "AREM Technologies | Software a Medida, Automatización, IA y AREM PDF Studio",
    template: "%s | AREM Technologies",
  },
  description:
    "Eliminamos trabajo manual y cuellos de botella operativos con software corporativo a medida, automatización, IA y AREM PDF Studio (100% local Zero-Cloud) en Guadalajara y todo México.",
  keywords: [
    "desarrollo de software a medida",
    "automatización de procesos",
    "inteligencia artificial empresas",
    "AREM PDF Studio",
    "editor PDF sin nube",
    "editor PDF corporativo México",
    "Guadalajara software empresarial",
  ],
  openGraph: {
    type: "website",
    locale: "es_MX",
    url: SITE_URL,
    siteName: "AREM Technologies",
    title: "AREM Technologies | Software a Medida, Automatización e IA",
    description:
      "Software corporativo a medida, automatización estratégica e inteligencia artificial. Conoce AREM PDF Studio, nuestra suite de escritorio 100% local.",
    images: [
      {
        url: "/pdf-studio-editor.jpg",
        width: 1024,
        height: 641,
        alt: "AREM Technologies y AREM PDF Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AREM Technologies | Software a Medida, Automatización e IA",
    description:
      "Transformamos tu operación con software corporativo, automatización con IA y AREM PDF Studio 100% local.",
    images: ["/pdf-studio-editor.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es-MX"
      className={`${poppins.variable} font-sans h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <WhatsAppFloat />
        <ScrollToTop />
      </body>
    </html>
  );
}
