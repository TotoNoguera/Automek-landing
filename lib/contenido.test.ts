import { describe, expect, it } from "vitest";
import {
  PENDIENTES,
  condicionesConDetalle,
  preguntasConRespuesta,
  testimoniosPublicables,
  videosCompletos,
} from "./contenido";

describe("datos pendientes", () => {
  it("nada sin confirmar está cargado", () => {
    expect(PENDIENTES).toEqual({
      demo: null,
      primeraPersona: false,
      foto: null,
      implementacion: null,
      capacitacion: null,
      soporte: null,
      condiciones: [],
      preguntas: [],
      videos: [],
      testimonios: [],
    });
  });

  it("una pregunta o condición sin respuesta no se muestra", () => {
    expect(preguntasConRespuesta([{ q: "¿Demo?", a: "  " }, { q: "¿Otra?", a: "Sí." }])).toHaveLength(1);
    expect(condicionesConDetalle([{ nombre: "Usuarios", detalle: "" }])).toEqual([]);
  });

  it("un testimonio sin permiso escrito no se publica", () => {
    const base = { texto: "texto", nombre: "nombre", taller: "taller", localidad: "", usaDesde: "" };
    expect(testimoniosPublicables([{ ...base, permisoEscrito: false }])).toEqual([]);
    expect(testimoniosPublicables([{ ...base, permisoEscrito: true }])).toHaveLength(1);
  });

  it("un video sin subtítulos o sin portada no se publica", () => {
    const v = { titulo: "t", descripcion: "", src: "/v.mp4", poster: "/p.webp", subtitulos: "" };
    expect(videosCompletos([v])).toEqual([]);
    expect(videosCompletos([{ ...v, subtitulos: "/s.vtt" }])).toHaveLength(1);
  });
});
