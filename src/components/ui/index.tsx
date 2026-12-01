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

/** El "ojo" del símbolo po: círculo 306 con pupila 301. Decorativo. */
export function EyeIcon({ size = 52 }: { size?: number }) {
  return (
    <span
      aria-hidden="true"
      className="flex flex-none items-center justify-center rounded-full bg-celeste"
      style={{ width: size, height: size }}
    >
      <span className="rounded-full bg-azul" style={{ width: size * 0.3, height: size * 0.3 }} />
    </span>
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
      [{label}]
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
