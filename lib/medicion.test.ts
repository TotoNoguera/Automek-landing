import { describe, expect, it } from "vitest";
import {
  VERSION_CONSENTIMIENTO,
  configurarPixel,
  crearCola,
  crearMedidor,
  direccionLimpia,
  guardarDecision,
  leerDecision,
  puedeCargarBiblioteca,
  rutaMedible,
  tipoDeContacto,
  type Fbq,
} from "./medicion";
import { WHATSAPP_MESSAGES } from "./landing";

const ID = "2427352251405842";

describe("activación del Pixel", () => {
  it("apagado por defecto, y con un ID inválido", () => {
    expect(configurarPixel(ID, undefined, undefined)).toBeNull();
    expect(configurarPixel(ID, "false", VERSION_CONSENTIMIENTO)).toBeNull();
    expect(configurarPixel(undefined, "true", VERSION_CONSENTIMIENTO)).toBeNull();
    expect(configurarPixel("<script>", "true", VERSION_CONSENTIMIENTO)).toBeNull();
  });

  it("habilitarlo no alcanza: falta aprobar la versión vigente del consentimiento", () => {
    expect(configurarPixel(ID, "true", undefined)).toBeNull();
    expect(configurarPixel(ID, "true", "2025-01-01")).toBeNull();
    expect(configurarPixel(ID, "true", VERSION_CONSENTIMIENTO)).toEqual({ id: ID, modo: "activo" });
  });

  it("la biblioteca de Meta solo se puede cargar en modo activo y en el dominio publicado", () => {
    expect(puedeCargarBiblioteca("activo", "automek.web.app")).toBe(true);
    for (const dominio of ["localhost", "127.0.0.1", "automek.firebaseapp.com", "automek.web.app.ejemplo.com"]) {
      expect(puedeCargarBiblioteca("activo", dominio)).toBe(false);
    }
    expect(puedeCargarBiblioteca("revision", "automek.web.app")).toBe(false);
    expect(puedeCargarBiblioteca("apagado", "automek.web.app")).toBe(false);
  });
});

describe("consentimiento", () => {
  it("solo vale una elección explícita de la versión vigente", () => {
    expect(leerDecision(guardarDecision("aceptado"))).toBe("aceptado");
    expect(leerDecision(guardarDecision("rechazado"))).toBe("rechazado");
    for (const raw of [null, "", "aceptado", "{", "true", JSON.stringify({ version: "vieja", decision: "aceptado" }), JSON.stringify({ version: VERSION_CONSENTIMIENTO, decision: "si" })]) {
      expect(leerDecision(raw)).toBeNull();
    }
  });
});

describe("datos que podrían identificar a una persona", () => {
  it("quita parámetros y anclas que no son de campaña ni de sección", () => {
    expect(direccionLimpia("https://automek.web.app/?email=a%40b.com&utm_source=meta&tel=221555&fbclid=abc#precio")).toBe(
      "https://automek.web.app/?utm_source=meta&fbclid=abc#precio",
    );
    expect(direccionLimpia("https://automek.web.app/#email=a@b.com")).toBe("https://automek.web.app/");
    expect(direccionLimpia("https://automek.web.app/#sistema-stock")).toBe("https://automek.web.app/#sistema-stock");
  });

  it("no mide direcciones desconocidas", () => {
    expect(rutaMedible("/")).toBe(true);
    expect(rutaMedible("/privacidad")).toBe(true);
    expect(rutaMedible("/juan-perez")).toBe(false);
  });
});

function preparar() {
  const ventana: { fbq?: Fbq } = {};
  const fbq = crearCola(ventana);
  const medidor = crearMedidor(fbq, ID);
  return { ventana, fbq, medidor, ordenes: () => fbq.queue as unknown[][] };
}

describe("eventos", () => {
  it("inicializa una vez, sin PageView automático ni eventos automáticos", () => {
    const { ventana, fbq, ordenes } = preparar();
    expect(crearCola(ventana)).toBe(fbq);
    expect(fbq.disablePushState).toBe(true);
    expect(ordenes()).toEqual([["set", "autoConfig", false, ID], ["init", ID]]);
  });

  it("registra un PageView por cambio de página, sin repetir", () => {
    const { medidor, ordenes } = preparar();
    for (const ruta of ["/", "/", "/privacidad", "/privacidad", "/"]) medidor.pagina(ruta);
    expect(ordenes().filter((o) => o[1] === "PageView")).toHaveLength(3);
  });

  it("un clic produce un solo evento Contact, y el doble clic no lo repite", () => {
    const { medidor, ordenes } = preparar();
    expect(medidor.contacto("hero", 10_000)).toBe(true);
    expect(medidor.contacto("hero", 10_300)).toBe(false);
    expect(medidor.contacto("precio", 10_400)).toBe(true);
    expect(medidor.contacto("hero", 12_000)).toBe(true);
    expect(ordenes().filter((o) => o[1] === "Contact")).toEqual([
      ["track", "Contact", { content_name: "hero", content_category: "demo" }],
      ["track", "Contact", { content_name: "precio", content_category: "demo" }],
      ["track", "Contact", { content_name: "hero", content_category: "demo" }],
    ]);
  });

  it("clasifica los ocho botones y no envía el número ni el mensaje", () => {
    const tipos = Object.fromEntries(Object.keys(WHATSAPP_MESSAGES).map((b) => [b, tipoDeContacto(b)]));
    expect(tipos).toEqual({ header: "demo", hero: "demo", precio: "demo", preguntas: "consulta", recorrido: "demo", barra: "demo", final: "demo", footer: "consulta" });
    const { medidor, ordenes } = preparar();
    Object.keys(WHATSAPP_MESSAGES).forEach((b, i) => medidor.contacto(b, i * 5000));
    expect(JSON.stringify(ordenes())).not.toMatch(/wa\.me|Hola|5492/);
  });
});
