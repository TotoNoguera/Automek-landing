import type { Metadata } from "next";
import { OFFER, SITE_URL, formatPrecio, whatsAppHref } from "@/lib/landing";
import { CampaignBar } from "@/components/landing/Campaign";
import { LandingHeader } from "@/components/landing/LandingHeader";
import { Hero } from "@/components/landing/Hero";
import { Problems } from "@/components/landing/Problems";
import { Tour } from "@/components/landing/Tour";
import { Features } from "@/components/landing/Features";
import { StickyCta } from "@/components/landing/StickyCta";
import { WhatsAppCta } from "@/components/landing/primitives";
import { Pricing } from "@/components/landing/Pricing";
import { Faq } from "@/components/landing/Faq";
import { FinalCta, LandingFooter } from "@/components/landing/Closing";
import { MetaPixel } from "@/components/landing/MetaPixel";

const title = "AUTOMEK — Sistema de gestión para talleres mecánicos";
const description =
  "Turnos, presupuestos, órdenes de trabajo, stock y caja de tu taller en un solo lugar. Implementación, capacitación y soporte incluidos.";
const ogImage = { url: "/landing/og.jpg", width: 1200, height: 630, alt: "AUTOMEK: sistema de gestión para talleres mecánicos" };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "es_AR", url: "/", siteName: "AUTOMEK", title, description, images: [ogImage] },
  twitter: { card: "summary_large_image", title, description, images: [ogImage.url] },
};

export default function LandingPage() {
  return (
    <>
      <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-md focus:bg-brand-700 focus:px-4 focus:py-2 focus:text-white">
        Saltar al contenido
      </a>
      <CampaignBar />
      <LandingHeader />
      <main id="contenido">
        <Hero />
        <Problems />
        <Tour />
        <Features />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <LandingFooter />
      {whatsAppHref("barra") && (
        <StickyCta
          price={
            <>
              <span className="block text-base font-extrabold text-white">{formatPrecio(OFFER.precioInicial)}</span>
              <span className="block text-[11px] text-carbon-400">para empezar</span>
            </>
          }
        >
          <WhatsAppCta context="barra" label="Pedir demo" className="w-full" />
        </StickyCta>
      )}
      <MetaPixel />
    </>
  );
}
