# automek-landing — sitio comercial de AUTOMEK

Landing de AUTOMEK y página de privacidad. Es un proyecto **separado del sistema**: no tiene base de datos, autenticación ni secretos.

- Precios, WhatsApp y direcciones: `lib/landing.ts`.
- Datos comerciales sin confirmar (demo, implementación, soporte, condiciones, videos, testimonios): `lib/contenido.ts`. Lo que está vacío no se muestra.
- Vista previa local: `npm run build` y `npm run preview` (http://localhost:4200).
- Variables: `.env.example`.
- Medición con el Pixel de Meta (apagada, con aviso de consentimiento y eventos documentados): `docs/medicion.md`.
- Las capturas son del sistema con datos ficticios. Si cambia una pantalla del sistema, hay que revisar sus textos y capturas.

```
npm install
npm run lint
npm test
npm run build
```

## Alojamiento

Sitio estático: `npm run build` genera la carpeta `out/`. La configuración para Firebase Hosting está en `firebase.json`. Publica en el sitio `automek` del proyecto `automek-landing`: https://automek.web.app
Al compilar para publicar hay que definir `NEXT_PUBLIC_SITE_URL` (dirección definitiva) y `NEXT_PUBLIC_AUTOMEK_WHATSAPP`.
Sin la primera, la URL canónica y el sitemap salen con `localhost`; sin la segunda, el sitio sale sin botones de contacto.

Pendiente antes de publicar: completar la política de privacidad (comentarios en `app/privacidad/page.tsx`) y usar un plan de alojamiento que permita uso comercial.
