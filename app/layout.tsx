import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TiendaOnline — descubre algo nuevo",
  description: "Descubre productos que te encantarán en TiendaOnline.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
