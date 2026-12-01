"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { LOGIN_URL, NAV_LINKS } from "@/lib/landing";
import { Brand, WhatsAppCta } from "./primitives";
import styles from "./landing.module.css";

export function LandingHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-carbon-700/70 bg-carbon-950/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:gap-3 sm:px-8">
        <a href="#inicio" aria-label="AUTOMEK, volver al inicio" onClick={() => setOpen(false)} className="inline-flex min-h-11 items-center">
          <Brand />
        </a>

        <nav aria-label="Secciones" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-carbon-200 transition-colors hover:text-white">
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
