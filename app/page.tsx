import type { Metadata } from "next";
import { SITE_URL, whatsAppHref } from "@/lib/landing";
import { LandingHeader } from "@/components/landing/LandingHeader";
import { Hero } from "@/components/landing/Hero";
import { Problems } from "@/components/landing/Problems";
import { Solution } from "@/components/landing/Solution";
import { SystemTour } from "@/components/landing/SystemTour";
import { Control } from "@/components/landing/Control";
import { Daily } from "@/components/landing/Daily";
import { Trust } from "@/components/landing/Trust";
import { Pricing } from "@/components/landing/Pricing";
import { Faq } from "@/components/landing/Faq";
import { FinalCta, LandingFooter } from "@/components/landing/Closing";
import { StickyCta } from "@/components/landing/StickyCta";
import { WhatsAppCta } from "@/components/landing/primitives";
import { MetaPixel } from "@/components/landing/MetaPixel";

const title = "AUTOMEK — Sistema de gestión para talleres mecánicos";
const description =
  "Mirá qué auto está listo, quién te debe, cuánto entró y qué repuesto reponer. Sistema de gestión para talleres mecánicos.";
const ogImage = { url: "/landing/og.jpg", width: 1200, height: 630, alt: "AUTOMEK: sabé qué auto está listo, quién te debe y cuánto entró" };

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
      <LandingHeader />
      <main id="contenido">
        <Hero />
        <Problems />
        <Solution />
        <SystemTour />
        <Control />
        <Daily />
        <Trust />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <LandingFooter />
      {whatsAppHref("barra") && (
        <StickyCta>
          <WhatsAppCta context="barra" label="Pedir demo" className="min-h-12 w-full" />
        </StickyCta>
      )}
      <MetaPixel />
    </>
  );
}
