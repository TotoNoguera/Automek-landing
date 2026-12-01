"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { LOGIN_URL, NAV_LINKS } from "@/lib/landing";
import { Brand, WhatsAppCta } from "./primitives";
import styles from "./landing.module.css";
import { cn } from "@/lib/utils";

export function LandingHeader() {
  const [open, setOpen] = useState(false);
  // Arriba de todo la barra se funde con la portada; al bajar gana fondo y borde
  const [bajo, setBajo] = useState(false);

  useEffect(() => {
    const alMover = () => setBajo(window.scrollY > 8);
    alMover();
    window.addEventListener("scroll", alMover, { passive: true });
    return () => window.removeEventListener("scroll", alMover);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b backdrop-blur transition-colors duration-200",
        bajo || open ? "border-carbon-600/80 bg-carbon-950/95" : "border-transparent bg-carbon-950/60"
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:gap-3 sm:px-8">
        <a href="#inicio" aria-label="AUTOMEK, volver al inicio" onClick={() => setOpen(false)} className="inline-flex min-h-11 items-center">
          <Brand />
        </a>

        <nav aria-label="Secciones" className="hidden items-center gap-6 lg:flex xl:gap-8">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="rounded-sm py-1 text-sm text-carbon-200 underline-offset-8 transition-colors hover:text-white hover:underline hover:decoration-brand-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-4">
          {/* Enlace común (no <Link>): entrar a la app recarga la página y no arrastra scripts de la landing */}
          <a href={LOGIN_URL} className="hidden text-sm text-carbon-300 transition-colors hover:text-white sm:block">
            Ingresar
          </a>
          <span className={styles.ctaSuperior}>
            <WhatsAppCta context="header" size="sm" label="Pedir demo" compacto fallback={{ href: "#precio", label: "Ver precio" }} />
          </span>
          <button
            type="button"
            className="-mr-1.5 flex h-11 w-11 items-center justify-center rounded-md text-carbon-100 hover:bg-carbon-800 lg:hidden"
            aria-expanded={open}
            aria-controls="menu-landing"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="menu-landing" aria-label="Menú" className="border-t border-carbon-700 bg-carbon-950 px-5 py-2 lg:hidden">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block rounded-md py-3.5 text-base text-carbon-100">
              {l.label}
            </a>
          ))}
          <a href={LOGIN_URL} className="mt-1 block border-t border-carbon-700 py-3.5 text-base text-carbon-200">
            Ingresar al sistema
          </a>
        </nav>
      )}
    </header>
  );
}
