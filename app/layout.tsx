import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "@fontsource-variable/archivo/wdth.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Soulayman Taoufiqui · Réseaux, systèmes & sécurité",
  description:
    "Portfolio de Soulayman Taoufiqui, technicien réseaux et systèmes en alternance (BTS SIO SISR). Projets, veille technologique et parcours.",
  openGraph: {
    title: "Soulayman Taoufiqui",
    description: "Réseaux, systèmes, sécurité. Projets, veille et parcours.",
    type: "website",
    locale: "fr_FR",
  },
};

export const viewport: Viewport = { themeColor: "#e6e0f4" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
