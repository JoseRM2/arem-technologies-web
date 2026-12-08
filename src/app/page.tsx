import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Products } from "@/components/sections/Products";
import { Method } from "@/components/sections/Method";
import { Solutions } from "@/components/sections/Solutions";
import { Valores } from "@/components/sections/Valores";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col w-full bg-[#131428] selection:bg-[#0F62AC] selection:text-white">
      <Navbar />
      <Hero />
      <Products />
      <Method />
      <Solutions />
      <Valores />
      <Faq />
      <Contact />
      <Footer />
    </main>
  );
}
