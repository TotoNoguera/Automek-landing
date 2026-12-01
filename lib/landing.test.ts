import { describe, expect, it } from "vitest";
import {
  OFFER,
  formatPrecio,
  parsePixelId,
  parseWhatsAppNumber,
  whatsAppHref,
} from "./landing";

describe("precios de la landing", () => {
  it("usa solo los precios reales, sin precio anterior de referencia", () => {
    expect(OFFER).toEqual({ precioInicial: 260000, abonoMensual: 154000 });
    expect(formatPrecio(OFFER.precioInicial)).toBe("$260.000");
  });
});

describe("WhatsApp de la landing", () => {
  it("sin un número válido no genera enlaces", () => {
    for (const raw of [undefined, "", "pendiente", "12345", "0221 555-0000", "549-ABC"]) {
      expect(parseWhatsAppNumber(raw)).toBeNull();
    }
    expect(whatsAppHref("hero", null)).toBeNull();
  });

  it("normaliza el formato internacional y codifica el mensaje", () => {
    // número ficticio, solo para la prueba
    expect(parseWhatsAppNumber("+54 9 11 5555-0199")).toBe("5491155550199");
    const href = new URL(whatsAppHref("precio", "5491155550199")!);
    expect(href.origin + href.pathname).toBe("https://wa.me/5491155550199");
    expect(href.searchParams.get("text")).toContain("$260.000");
    expect(href.searchParams.get("text")).toContain("$154.000");
  });
});

describe("Meta Pixel", () => {
  it("solo se activa con ID numérico y habilitación explícita", () => {
    expect(parsePixelId("123456789012345", undefined)).toBeNull();
    expect(parsePixelId("123456789012345", "false")).toBeNull();
    expect(parsePixelId("<script>", "true")).toBeNull();
    expect(parsePixelId(undefined, "true")).toBeNull();
    expect(parsePixelId("123456789012345", "true")).toBe("123456789012345");
  });
});
