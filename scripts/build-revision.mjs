// Compila el modo revisión del consentimiento en out-revision/ y después vuelve a compilar out/ con la medición apagada.
// El modo revisión nunca carga la biblioteca de Meta. No publica nada.
import { spawnSync } from "node:child_process";
import { cpSync, rmSync } from "node:fs";

function compilar(medicion) {
  const env = {
    ...process.env,
    NEXT_PUBLIC_SITE_URL: "https://automek.web.app",
    NEXT_PUBLIC_META_PIXEL_ID: "2427352251405842",
    NEXT_PUBLIC_META_PIXEL_ENABLED: medicion,
    NEXT_PUBLIC_META_CONSENT_APROBADO: "",
  };
  const r = spawnSync(process.execPath, ["node_modules/next/dist/bin/next", "build"], { env, stdio: "inherit" });
  if (r.status !== 0) process.exit(r.status ?? 1);
}

compilar("revision");
rmSync("out-revision", { recursive: true, force: true });
cpSync("out", "out-revision", { recursive: true });
compilar("false");
console.log("Listo: out-revision/ (aviso visible, sin envíos) y out/ (medición apagada).");
