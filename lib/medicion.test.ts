import { describe, expect, it } from "vitest";
import {
  VERSION_CONSENTIMIENTO,
  configurarPixel,
  crearCola,
  crearMedidor,
  direccionLimpia,
  valorDeCampaniaValido,
  PARAMETROS_PERMITIDOS,
  ANCLAS_PERMITIDAS,
  referenteLimpio,
  validarOrden,
  NOMBRE_PREFERENCIAS,
  BOTONES_MEDIBLES,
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
    expect(direccionLimpia("https://automek.web.app/?email=a%40b.com&utm_source=meta&tel=221555&fbclid=IwAR0abcDEFxyz789#precio")).toBe(
      "https://automek.web.app/?utm_source=meta&fbclid=IwAR0abcDEFxyz789#precio",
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
    expect(ordenes().filter((o) => o[1] === "PageView" || (o[0] === "trackSingle" && o[2] === "PageView"))).toHaveLength(3);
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

describe("valores de los parámetros de campaña", () => {
  const B = "https://automek.web.app/";

  it("la lista de claves permitidas es explícita y cerrada", () => {
    expect([...PARAMETROS_PERMITIDOS]).toEqual(["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "utm_id", "fbclid"]);
    expect(direccionLimpia(B + "?email=a%40b.com&nombre=ana&UTM_SOURCE=meta&utm_extra=1&gclid=abc12345")).toBe(B);
  });

  it("descarta valores con correos, teléfonos, nombres o textos largos", () => {
    const sucios = [
      "utm_source=ana%40ejemplo.com",
      "utm_medium=2215550000",
      "utm_campaign=5492212045243",
      "utm_content=%2B54%209%20221%20555-0000",
      "utm_content=221-555-0000",
      "utm_content=221.555.0000",
      "utm_source=2026-11-18",
      "fbclid=IwAR-221-555-0000-xyz",
      "utm_term=Ana%20Perez",
      "utm_term=ana.perez@ejemplo",
      "utm_id=juan%2540ejemplo.com",
      "utm_id=123456789012",
      "utm_campaign=" + "a".repeat(61),
      "fbclid=ana%40ejemplo.com",
      "fbclid=2215550000",
      "fbclid=IwAR2215550000abc",
      "fbclid=corto",
      "utm_source=ana%20perez",
      "utm_source=%3Cscript%3E",
    ];
    for (const consulta of sucios) expect(direccionLimpia(B + "?" + consulta), consulta).toBe(B);
  });

  it("conserva una campaña legítima, incluidos los identificadores largos de Meta", () => {
    const ok = "?utm_source=facebook&utm_medium=paid_social&utm_campaign=lanzamiento_nov-2026&utm_content=video.1&fbclid=IwAR0abc_DEF-xyz789&utm_id=120210234567890123";
    expect(direccionLimpia(B + ok + "#precio")).toBe(B + ok + "#precio");
  });

  it("una clave repetida conserva solo el primer valor válido", () => {
    expect(direccionLimpia(B + "?utm_source=ana%40ejemplo.com&utm_source=meta&utm_source=otro")).toBe(B + "?utm_source=meta");
  });

  it("solo se conservan las anclas reales de la página", () => {
    for (const ancla of ANCLAS_PERMITIDAS) expect(direccionLimpia(B + ancla)).toBe(B + ancla);
    for (const mala of ["#ana-perez", "#email=ana@ejemplo.com", "#2215550000", "#Precio", "#precio2", "#"]) expect(direccionLimpia(B + mala), mala).toBe(B);
  });

  it("valida cada valor por separado", () => {
    expect(valorDeCampaniaValido("utm_source", "meta")).toBe(true);
    expect(valorDeCampaniaValido("utm_source", "meta ads")).toBe(false);
    expect(valorDeCampaniaValido("utm_id", "120210234567890123")).toBe(true);
    expect(valorDeCampaniaValido("fbclid", "IwAR0abc_DEF-xyz789")).toBe(true);
    expect(valorDeCampaniaValido("fbclid", "12345678")).toBe(false);
  });
});

describe("de dónde llegó la persona", () => {
  it("solo se informa el sitio de origen, nunca su ruta ni sus parámetros", () => {
    expect(referenteLimpio("https://automek.web.app/?email=ana%40ejemplo.com&tel=2215550000")).toBe("https://automek.web.app/");
    expect(referenteLimpio("https://mail.ejemplo.com/inbox/mensaje?usuario=ana#cuerpo")).toBe("https://mail.ejemplo.com/");
    expect(referenteLimpio("https://www.google.com/search?q=taller+de+juan+perez")).toBe("https://www.google.com/");
  });

  it("sin origen o con un origen que no es web, no se informa nada", () => {
    for (const raro of ["", "no es una url", "android-app://com.ejemplo.app/", "javascript:alert(1)", "data:text/html,hola"]) {
      expect(referenteLimpio(raro)).toBe("");
    }
  });
});

describe("valores enviados a Meta: solo los permitidos", () => {
  it("los botones medibles son exactamente los ocho de la landing", () => {
    expect([...BOTONES_MEDIBLES].sort()).toEqual(Object.keys(WHATSAPP_MESSAGES).sort());
    expect(BOTONES_MEDIBLES).toHaveLength(8);
  });

  it("un botón alterado en el navegador no genera ningún evento", () => {
    const { medidor, ordenes } = preparar();
    for (const raro of ["juan@ejemplo.com", "2215550000", "hero ", "HERO", "", "<script>", "Hola, quiero una demo"]) {
      expect(medidor.contacto(raro, 1000)).toBe(false);
    }
    expect(ordenes().filter((o) => o[1] === "Contact")).toHaveLength(0);
  });

  it("todo lo que envía el medidor pasa la validación de lo permitido", () => {
    const { medidor, ordenes } = preparar();
    medidor.pagina("/");
    BOTONES_MEDIBLES.forEach((b, i) => medidor.contacto(b, i * 5000));
    medidor.pagina("/privacidad");
    expect(ordenes().length).toBe(2 + 2 + 8);
    expect(ordenes().map((o) => validarOrden(o, ID))).toEqual(ordenes().map(() => null));
  });

  it("la validación rechaza lo que no esté permitido", () => {
    const malos: unknown[][] = [
      ["track", "Lead"],
      ["track", "PageView", { email: "ana@ejemplo.com" }],
      ["track", "Contact", { content_name: "hero", content_category: "demo", telefono: "221" }],
      ["track", "Contact", { content_name: "juan@ejemplo.com", content_category: "demo" }],
      ["track", "Contact", { content_name: "hero", content_category: "consulta" }],
      ["track", "Contact"],
      ["init", ID, { em: "hash" }],
      ["init", "123456"],
      ["set", "autoConfig", true, ID],
      ["trackCustom", "Cualquiera"],
    ];
    for (const m of malos) expect(validarOrden(m, ID), JSON.stringify(m)).not.toBeNull();
  });
});

describe("PageView en la navegación interna", () => {
  it("el primero de la carga usa track y los siguientes usan trackSingle con el ID del Pixel", () => {
    const { medidor, ordenes } = preparar();
    for (const ruta of ["/", "/privacidad", "/", "/"]) medidor.pagina(ruta);
    expect(ordenes().slice(2)).toEqual([["track", "PageView"], ["trackSingle", ID, "PageView"], ["trackSingle", ID, "PageView"]]);
    expect(ordenes().map((o) => validarOrden(o, ID))).toEqual(ordenes().map(() => null));
  });

  it("la validación solo acepta trackSingle para PageView y con el ID correcto", () => {
    expect(validarOrden(["trackSingle", ID, "PageView"], ID)).toBeNull();
    for (const mala of [["trackSingle", "999999", "PageView"], ["trackSingle", ID, "Contact"], ["trackSingle", ID, "PageView", { x: 1 }], ["trackSingle", ID]]) {
      expect(validarOrden(mala, ID), JSON.stringify(mala)).not.toBeNull();
    }
  });
});

describe("nombre del control de preferencias", () => {
  it("es «Cookies y publicidad»", () => {
    expect(NOMBRE_PREFERENCIAS).toBe("Cookies y publicidad");
  });
});
