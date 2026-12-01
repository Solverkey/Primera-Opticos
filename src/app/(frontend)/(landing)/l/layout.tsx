import Link from "next/link";
import type { Metadata } from "next";
import Image from "next/image";
import { centros } from "@/lib/data";

/** Landings ocultas (buzoneo, jornada, anuncio): fuera del menú y sin indexar. */
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function LandingLayout({ children }: { children: React.ReactNode }) {
  const principal = centros[0];
  return (
    <>
      <header className="border-b border-linea">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-3.5">
          <Image src="/brand/logo-fondo-blanco.png" alt="primera Ópticos La Rioja" width={120} height={62} priority />
          <a href={`tel:${principal.tel}`} className="text-lg no-underline">
            Llámanos al <strong>{principal.telefono}</strong>
          </a>
        </div>
      </header>
      <main id="contenido" className="flex-1">
        {children}
      </main>
      <footer className="bg-azul text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-4 px-6 py-7">
          <span>
            {centros.map((c, i) => (
              <span key={c.slug}>
                {i > 0 && " · "}
                {c.nombreCorto} · <strong>{c.telefono}</strong>
              </span>
            ))}
          </span>
          <span className="text-sm">
            <Link href="/privacidad" className="text-white hover:text-white">Privacidad</Link> ·{" "}
            <Link href="/aviso-legal" className="text-white hover:text-white">Aviso legal</Link>
          </span>
        </div>
      </footer>
    </>
  );
}
