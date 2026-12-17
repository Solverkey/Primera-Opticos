"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/data";

export function MainNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const caja = document.getElementById("lona-marca");
    const a = document.getElementById("lona-marca-a");
    const b = document.getElementById("lona-marca-b");
    if (!caja || !(a instanceof HTMLVideoElement) || !(b instanceof HTMLVideoElement) || !caja.dataset.fuentes) return;
    const fuentes = JSON.parse(caja.dataset.fuentes) as string[];
    const nombres = JSON.parse(caja.dataset.nombres || "[]") as string[];
    if (fuentes.length < 2) return;

    let activo = a;
    let espera = b;
    let enPantalla = 0;
    let fallos = 0;
    let vivo = true;
    const cargada = new WeakMap<HTMLVideoElement, string>();

    function precargar(video: HTMLVideoElement, indice: number) {
      const src = fuentes[indice % fuentes.length];
      if (cargada.get(video) === src) return;
      cargada.set(video, src);
      video.src = src;
      video.load();
    }

    function mostrar() {
      if (!vivo) return;
      const siguiente = (enPantalla + 1) % fuentes.length;
      espera.style.zIndex = "1";
      activo.style.zIndex = "0";
      espera.play().catch(() => {});
      enPantalla = siguiente;
      activo.setAttribute("aria-hidden", "true");
      espera.setAttribute("aria-label", nombres[enPantalla] ?? "");
      espera.removeAttribute("aria-hidden");
      const visto = activo;
      activo = espera;
      espera = visto;
      visto.pause();
      precargar(visto, enPantalla + 1);
    }

    function alTerminar(evento: Event) {
      if (!vivo || evento.target !== activo) return;
      fallos = 0;
      mostrar();
    }

    function alFallar(evento: Event) {
      if (!vivo || evento.target !== activo) return;
      fallos += 1;
      if (fallos >= fuentes.length) return;
      mostrar();
    }

    cargada.set(a, a.currentSrc || fuentes[0]);
    cargada.set(b, b.currentSrc || fuentes[1 % fuentes.length]);
    a.addEventListener("ended", alTerminar);
    b.addEventListener("ended", alTerminar);
    a.addEventListener("error", alFallar);
    b.addEventListener("error", alFallar);
    activo.play().catch(() => {});
    return () => {
      vivo = false;
      a.removeEventListener("ended", alTerminar);
      b.removeEventListener("ended", alTerminar);
      a.removeEventListener("error", alFallar);
      b.removeEventListener("error", alFallar);
    };
  }, [pathname]);

  return (
    <nav aria-label="Principal" className="order-last w-full md:order-none md:w-auto">
      <button
        type="button"
        className="flex min-h-11 cursor-pointer items-center gap-2 font-bold md:hidden"
        aria-expanded={open}
        aria-controls="menu-principal"
        onClick={() => setOpen((v) => !v)}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
        Menú
      </button>
      <ul
        id="menu-principal"
        className={`${open ? "flex" : "hidden"} flex-col gap-1 pt-2 text-[1.0625rem] font-bold md:flex md:flex-row md:flex-wrap md:gap-7 md:pt-0`}
      >
        {nav.map((item) => {
          const active = item.href !== "/#servicios" && pathname.startsWith(item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={`inline-block py-2.5 underline-offset-[6px] decoration-celeste decoration-[3px] ${active ? "underline" : "no-underline hover:underline"}`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
