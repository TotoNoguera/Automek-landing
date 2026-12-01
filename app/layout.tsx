import type { Metadata } from "next";
import { Archivo, Inter } from "next/font/google";
import "@/styles/globals.css";
import { Medicion } from "@/components/medicion/Medicion";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
// Títulos: Archivo un poco expandida, con carácter de rotulado de taller sin caer en lo decorativo
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", preload: false });

export const metadata: Metadata = {
  title: "AUTOMEK — Sistema de gestión para talleres mecánicos",
  description: "Sistema de gestión para talleres mecánicos",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${inter.variable} ${archivo.variable} dark`}>
      <body className="font-sans">
        {/* Primero en el orden del teclado y de los lectores de pantalla; se dibuja fijo al pie */}
        <Medicion />
        {children}
      </body>
    </html>
  );
}
