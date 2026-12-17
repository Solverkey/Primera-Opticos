import type { Metadata } from "next";
import localFont from "next/font/local";
import { CookieBanner } from "@/components/layout/CookieBanner";
import "../globals.css";

const din = localFont({
  src: [
    { path: "../fonts/D-DIN.ttf", weight: "400", style: "normal" },
    { path: "../fonts/D-DIN-Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-din",
  display: "swap",
  fallback: ["Arial", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://primeraopticoslarioja.es"),
  title: {
    default: "Óptica y audiología en Logroño, Calahorra y Arnedo · primera Ópticos",
    template: "%s · primera Ópticos",
  },
  description:
    "Primeros en salud visual y auditiva. Óptica, lentillas y audiología en Logroño (C.C. Parque Rioja), Calahorra y Arnedo desde 1996.",
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: "primera Ópticos",
  },
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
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
