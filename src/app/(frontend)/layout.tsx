import type { Metadata } from "next";
import localFont from "next/font/local";
import { CookieBanner } from "@/components/layout/CookieBanner";
import "../globals.css";

const din = localFont({
  src: [
    { path: "../fonts/ddinpro-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/ddinpro-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-din",
  display: "swap",
  fallback: ["Arial", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://primeraopticoslarioja.es"),
  title: {
    default: "primera Ópticos · Óptica y audiología en La Rioja",
    template: "%s · primera Ópticos",
  },
  description:
    "Ópticos-optometristas y audiología en Logroño (C.C. Parque Rioja), Calahorra y Arnedo desde 1996. Pide cita online.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={din.variable}>
      <body className="min-h-full flex flex-col">
        {children}
        <CookieBanner />
      </body>
    </html>
  );
}
