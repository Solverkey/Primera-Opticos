import Image from "next/image";
import Link from "next/link";
import { centros, contacto } from "@/lib/data";
import { BrandIcon, ButtonLink } from "@/components/ui";
import { MainNav } from "./MainNav";
import { TextSizeControls } from "./TextSizeControls";

export function TopBar() {
  const principal = contacto.telefonoPrincipal;
  return (
    <>
      <div className="bg-azul text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-2 text-[0.9375rem]">
          <span className="font-bold tracking-[0.12em]">ÓPTICA · AUDIOLOGÍA · DESDE 1996</span>
          <div className="flex flex-wrap items-center gap-4">
            <TextSizeControls />
            <a href={`tel:${principal.tel}`} className="inline-flex items-center gap-2 text-white hover:text-white">
              <BrandIcon name="telefono" size={18} light />
              Llámanos al <strong>{principal.telefono}</strong>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

export function Header() {
  return (
    <header className="border-b border-linea bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-4 px-6 py-3.5">
        <Link href="/" aria-label="primera Ópticos La Rioja, inicio" className="block leading-none">
          {/* Versión reducida ≥ 120 px (guía §1) */}
          <Image src="/brand/logo-fondo-blanco.png" alt="primera Ópticos La Rioja" width={128} height={66} priority />
        </Link>
        <MainNav />
        <ButtonLink href="/pide-cita" className="text-[1.0625rem]">
          <BrandIcon name="cita" size={20} light />
          Pide cita
        </ButtonLink>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-azul text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 pt-18 pb-10 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-5">
          <Image src="/brand/logo-fondo-oscuro-claim.png" alt="primera Ópticos La Rioja. Somos los primeros de La Rioja" width={240} height={148} />
          <Image src="/brand/cuno-1996-blanco.svg" alt="Desde 1996" width={96} height={96} />
        </div>
        <div className="flex flex-col gap-2.5">
          <strong>Centros</strong>
          {centros.map((c) => (
            <span key={c.slug}>
              <Link href={`/centros/${c.slug}`} className="text-white hover:text-white">
                {c.nombre}
              </Link>
              <br />
              <a href={`tel:${c.tel}`} className="font-bold text-white hover:text-white">
                {c.telefono}
              </a>
            </span>
          ))}
        </div>
        <FooterLinks title="primera Ópticos" links={[["Servicios", "/servicios"], ["Equipo", "/#equipo"], ["Marcas", "/marcas"], ["Club Primera", "/club"], ["Sorteos", "/sorteos"], ["Comunidad", "/comunidad"]]} />
        <FooterLinks title="Legal" links={[["Accesibilidad", "/accesibilidad"], ["Privacidad", "/privacidad"], ["Cookies", "/cookies"], ["Aviso legal", "/aviso-legal"]]} />
      </div>
      <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-3 border-t border-linea px-6 pt-4 pb-8 text-sm">
        <span>© 2026 primera Ópticos · Óptica · Audiología</span>
        <span className="flex flex-wrap items-center gap-4">
          {contacto.redes.map((red) => (
            <a key={red.nombre} href={red.href} className="inline-flex items-center gap-2 text-white hover:text-white" target="_blank" rel="noopener">
              <BrandIcon name={red.icono} size={18} light />
              {red.nombre}
            </a>
          ))}
          <a href={`mailto:${contacto.email}`} className="inline-flex items-center gap-2 text-white hover:text-white">
          <BrandIcon name="email" size={18} light />
          Escríbenos
          </a>
        </span>
      </div>
    </footer>
  );
}

function FooterLinks({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div className="flex flex-col gap-2.5">
      <strong>{title}</strong>
      {links.map(([label, href]) => (
        <Link key={href} href={href} className="text-white hover:text-white">
          {label}
        </Link>
      ))}
    </div>
  );
}
