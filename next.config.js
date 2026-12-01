/** @type {import("next").NextConfig} */
// Sitio estático (Firebase Hosting): se genera la carpeta out/. Sin servidor no hay optimización de imágenes al vuelo.
const nextConfig = {
  reactStrictMode: true,
  output: "export",
  images: { unoptimized: true },
};

module.exports = nextConfig;
