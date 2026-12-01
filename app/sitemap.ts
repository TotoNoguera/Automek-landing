import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/landing";

// Necesario para la exportación estática: se genera al compilar
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/privacidad`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
