"use client";

import { useEffect } from "react";
import Script from "next/script";
import { META_PIXEL_ID } from "@/lib/landing";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

/**
 * No renderiza ni descarga nada si no hay un Pixel configurado y habilitado (ver lib/landing.ts).
 * Solo se monta en páginas públicas. Sin eventos automáticos ni seguimiento de navegación interna:
 * registra la visita y el clic a WhatsApp ("Contact").
 */
export function MetaPixel() {
  useEffect(() => {
    if (!META_PIXEL_ID) return;
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("[data-whatsapp]");
      if (link) window.fbq?.("track", "Contact", { content_name: link.getAttribute("data-whatsapp") });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!META_PIXEL_ID) return null;
  return (
    <Script id="meta-pixel" strategy="afterInteractive">
      {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq.disablePushState=true;fbq('set','autoConfig',false,'${META_PIXEL_ID}');fbq('init','${META_PIXEL_ID}');fbq('track','PageView');`}
    </Script>
  );
}
