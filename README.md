# automek-landing — sitio comercial de AUTOMEK

Landing de AUTOMEK y página de privacidad. Es un proyecto **separado del sistema**: no tiene base de datos, autenticación ni secretos.

- Precios, WhatsApp, direcciones y campaña: `lib/landing.ts`.
- Variables: `.env.example`.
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
