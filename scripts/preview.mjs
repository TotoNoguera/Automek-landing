// Vista previa local de la carpeta out/ (primero: npm run build). Imita las rutas limpias y la 404 de Firebase Hosting.
// No publica nada y solo escucha en esta computadora.
import http from "node:http";
import { readFileSync, statSync } from "node:fs";
import { gzipSync } from "node:zlib";
import path from "node:path";
import { fileURLToPath } from "node:url";

// "node scripts/preview.mjs out-revision 4201" sirve la compilación de revisión del consentimiento
const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", process.argv[2] || "out");
const PORT = Number(process.argv[3] || process.env.PORT) || 4200;
const TIPOS = { ".html": "text/html; charset=utf-8", ".js": "application/javascript", ".css": "text/css", ".webp": "image/webp", ".jpg": "image/jpeg", ".ico": "image/x-icon", ".xml": "application/xml", ".txt": "text/plain; charset=utf-8", ".woff2": "font/woff2" };
const esArchivo = (f) => {
  try {
    return statSync(f).isFile();
  } catch {
    return false;
  }
};

http
  .createServer((req, res) => {
    const url = new URL(req.url, "http://x");
    const p = decodeURIComponent(url.pathname);
    const redirigir = (a) => {
      res.writeHead(301, { location: a + url.search });
      res.end();
    };
    if (p.endsWith(".html")) return redirigir(p.replace(/(\/index)?\.html$/, "") || "/");
    if (p.length > 1 && p.endsWith("/")) return redirigir(p.slice(0, -1));
    const base = path.join(OUT, p);
    if (!path.resolve(base).startsWith(path.resolve(OUT))) {
      res.writeHead(400);
      return res.end();
    }
    let file = p === "/" ? path.join(OUT, "index.html") : esArchivo(base) ? base : esArchivo(base + ".html") ? base + ".html" : null;
    const status = file ? 200 : 404;
    file ??= path.join(OUT, "404.html");
    const ext = path.extname(file);
    let body = readFileSync(file);
    const headers = { "content-type": TIPOS[ext] ?? "application/octet-stream", "cache-control": "no-store" };
    if ([".html", ".js", ".css", ".xml", ".txt"].includes(ext) && /gzip/.test(req.headers["accept-encoding"] ?? "")) {
      body = gzipSync(body);
      headers["content-encoding"] = "gzip";
    }
    headers["content-length"] = body.length;
    res.writeHead(status, headers);
    res.end(req.method === "HEAD" ? undefined : body);
  })
  .listen(PORT, "127.0.0.1", () => console.log(`Vista previa local: http://localhost:${PORT}`));
