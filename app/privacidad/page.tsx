import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { META_PIXEL_ID, SITE_URL, WHATSAPP_NUMBER } from "@/lib/landing";
import { MetaPixel } from "@/components/landing/MetaPixel";
import { Brand } from "@/components/landing/primitives";

// BORRADOR INCOMPLETO, sin validación legal. Describe lo que hace esta web; no cubre los datos que los talleres
// cargan dentro del sistema. No completar nada sin datos confirmados por el responsable. Requiere revisión profesional.
// CONFIRMADO por el titular (30/11/2026): Tomás Noguera, persona física, La Plata, Buenos Aires, Argentina.
//  AUTOMEK es el nombre comercial. El contacto usa WhatsApp Business.
//  Por parte de AUTOMEK, solo el titular tiene acceso a las conversaciones (no dice nada sobre proveedores ni servicios).
//  El titular no pasa los datos de esos contactos a otros registros: están en los chats de WhatsApp Business.
// PENDIENTE (referencia: art. 6 de la Ley 25.326):
//  [copias] si WhatsApp Business hace copias de seguridad de los chats y dónde. Si las hay, revisar la frase publicada.
//  [domicilio] domicilio del responsable. La localidad publicada no lo reemplaza. No completar sin que lo proporcione.
//  [finalidad] otros usos de los datos, además de consultas, demostraciones y contratación.
//  [servicios] otros destinatarios, integraciones o sincronizaciones. Solo está confirmado WhatsApp Business: no suponer otros.
//  [registro] detalle de los datos que quedan en los chats y si corresponde informar un archivo o base de datos.
//  [entrega] si dar los datos es opcional u obligatorio, y consecuencias de no darlos o de que sean inexactos.
//  [derechos] canal y procedimiento para acceso, rectificación y supresión.
//  [conservación] plazo o criterio real de eliminación.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Privacidad — AUTOMEK",
  description: "Qué datos usa el sitio comercial de AUTOMEK.",
  alternates: { canonical: "/privacidad" },
};

export default function PrivacidadPage() {
  return (
    <main className="mx-auto min-h-screen max-w-2xl px-5 py-12">
      {/* prefetch={false}: evita precargar el CSS de la landing, que esta página no usa */}
      <Link href="/" prefetch={false} aria-label="AUTOMEK, volver al inicio"><Brand /></Link>
      <h1 className="mt-10 text-3xl font-bold tracking-tight text-white">Privacidad en este sitio</h1>
      <div className="mt-6 space-y-6 leading-relaxed text-carbon-200">
        <p>Esta página se refiere al sitio comercial de AUTOMEK, no a la información que cada taller carga dentro del sistema.</p>
        <section>
          <h2 className="font-semibold text-white">Responsable</h2>
          <p className="mt-1">
            AUTOMEK es el nombre comercial. Su titular y responsable es Tomás Noguera, persona física, de La Plata, Buenos
            Aires, Argentina.
          </p>
        </section>
        <section>
          <h2 className="font-semibold text-white">Formularios</h2>
          <p className="mt-1">El sitio comercial no tiene formularios ni te pide datos personales para recorrerlo.</p>
        </section>
        {WHATSAPP_NUMBER && (
          <section>
            <h2 className="font-semibold text-white">Contacto por WhatsApp</h2>
            <p className="mt-1">
              Al tocar un botón de contacto se abre WhatsApp con un mensaje sugerido, que podés cambiar antes de enviarlo.
              AUTOMEK usa WhatsApp Business para este contacto. Si enviás el mensaje, se reciben tu número y lo que escribas.
              Este canal se usa para atender consultas y coordinar demostraciones y contrataciones de AUTOMEK. Por parte de
              AUTOMEK, solo su titular tiene acceso a las conversaciones. AUTOMEK no pasa esos datos a otros registros: quedan
              en los chats de WhatsApp Business. WhatsApp trata esos datos según sus propias políticas.
            </p>
          </section>
        )}
        <section>
          <h2 className="font-semibold text-white">Medición y cookies</h2>
          <p className="mt-1">
            {META_PIXEL_ID
              ? "Este sitio usa el Pixel de Meta para medir las visitas y los clics hacia WhatsApp que llegan desde publicidad. Meta puede usar cookies y tratar esos datos según su propia política de privacidad."
              : "Este sitio comercial no tiene activadas herramientas de publicidad ni de analítica de terceros."}
          </p>
        </section>
        <section>
          <h2 className="font-semibold text-white">Alojamiento e ingreso al sistema</h2>
          <p className="mt-1">
            El proveedor de alojamiento puede registrar datos técnicos de cada visita, como la dirección IP y el navegador.
            Este sitio comercial no guarda cookies propias. El ingreso al sistema se hace en otra dirección, que usa las
            cookies necesarias para iniciar y mantener la sesión.
          </p>
        </section>
      </div>
      <Link href="/" prefetch={false} className="mt-10 inline-flex items-center gap-2 text-sm font-medium text-brand-400 hover:text-brand-300">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Volver al inicio
      </Link>
      <MetaPixel />
    </main>
  );
}
