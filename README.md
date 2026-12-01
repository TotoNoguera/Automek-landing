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

Pendiente antes de publicar: completar la política de privacidad (comentarios en `app/privacidad/page.tsx`) y usar un plan de alojamiento que permita uso comercial.
