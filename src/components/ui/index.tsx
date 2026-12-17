import Image from "next/image";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/**
 * Botones. La guía solo permite estos textos de CTA:
 * "Pide cita", "Ven a vernos", "Escríbenos", "Llámanos al…", "Más información".
 * (Los botones de formulario —Continuar, Enviar, Buscar— son controles, no CTA.)
 */
type Variant = "primary" | "light" | "outline-light";

const variants: Record<Variant, string> = {
  primary: "bg-azul text-white hover:bg-azul-hover hover:text-white",
  light: "bg-white text-azul hover:bg-hielo",
  "outline-light": "border-2 border-white text-white hover:bg-white hover:text-azul",
};

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 font-bold no-underline transition-colors";

export function ButtonLink({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link className={`${base} ${variants[variant]} ${className}`} {...props} />;
}

export function Button({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<"button"> & { variant?: Variant }) {
  return <button className={`${base} cursor-pointer ${variants[variant]} ${className}`} {...props} />;
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <span className={`text-sm font-bold tracking-[0.12em] uppercase ${light ? "text-white" : "text-azul"}`}>
      {children}
    </span>
  );
}

/** Cápsula = información (guía §6). */
export function Pill({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`inline-block self-start rounded-full border-2 border-celeste bg-white px-4 py-1 font-bold ${className}`}>
      {children}
    </span>
  );
}

/** Iconos del manual: trazo 301 sobre claro, blanco sobre 301. */
const ICONOS = {
  vision: "/brand/iconos/vision.png",
  audicion: "/brand/iconos/audicion.png",
  sol: "/brand/iconos/sol.png",
  lentillas: "/brand/iconos/lentillas.png",
  terapia: "/brand/iconos/terapia.png",
  horario: "/brand/iconos/horario.png",
  cita: "/brand/iconos/cita.png",
  club: "/brand/iconos/club.png",
  direccion: "/brand/iconos/direccion.png",
  telefono: "/brand/iconos/telefono.png",
  email: "/brand/iconos/email.png",
  whatsapp: "/brand/iconos/whatsapp.png",
  instagram: "/brand/iconos/instagram.png",
  facebook: "/brand/iconos/facebook.png",
  web: "/brand/iconos/web.png",
} as const;

export type Icono = keyof typeof ICONOS;

export function BrandIcon({ name, size = 40, light = false }: { name: Icono; size?: number; light?: boolean }) {
  return (
    <Image
      src={ICONOS[name]}
      alt=""
      width={size}
      height={size}
      aria-hidden
      className={light ? "brightness-0 invert" : undefined}
    />
  );
}

export function SectionTitle({ eyebrow, title, action }: { eyebrow: string; title: string; action?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="flex flex-col gap-2">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="text-4xl leading-tight font-bold md:text-[2.75rem]">{title}</h2>
      </div>
      {action}
    </div>
  );
}

/** Hueco de foto pendiente. Sustituir por <Image> cuando haya fotos reales. */
export function PhotoPlaceholder({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`flex items-center justify-center border border-linea bg-hielo text-sm text-gris ${className}`}
    >
      Foto
    </div>
  );
}

export function ArrowIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
