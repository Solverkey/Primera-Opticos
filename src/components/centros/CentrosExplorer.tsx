"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useMemo, useState } from "react";
import { centros } from "@/lib/data";
import { BrandIcon, ButtonLink, type Icono } from "@/components/ui";
import { inputClass } from "@/components/ui/forms";
import { CentrosMap } from "@/components/centros/CentrosMap";

const FILTROS = ["Todos", "Óptica", "Lentillas", "Audiología"] as const;

const normalize = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export function CentrosExplorer() {
  const [filtro, setFiltro] = useState<(typeof FILTROS)[number]>("Todos");
  const [vista, setVista] = useState<"lista" | "mapa">("lista");
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(centros[0].slug);
  const searchId = useId();

  const visibles = useMemo(
    () =>
      centros.filter(
        (c) =>
          (filtro === "Todos" || c.servicios.includes(filtro)) &&
          (!q || normalize(`${c.nombre} ${c.direccion}`).includes(normalize(q))),
      ),
    [filtro, q],
  );
  const cur = centros.find((c) => c.slug === sel) ?? centros[0];

  const chip = (on: boolean) =>
    `min-h-11 cursor-pointer rounded-full border-2 border-azul px-4 font-bold ${on ? "bg-azul text-white" : "bg-white text-azul"}`;

  return (
    <>
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex flex-[1_1_320px] gap-2">
          <label htmlFor={searchId} className="sr-only">
            Busca por localidad
          </label>
          <input id={searchId} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Localidad o código postal" className={`${inputClass} min-h-13 flex-1`} />
        </div>
        <div role="group" aria-label="Filtrar por servicio" className="flex flex-wrap gap-2">
          {FILTROS.map((f) => (
            <button key={f} type="button" aria-pressed={filtro === f} onClick={() => setFiltro(f)} className={chip(filtro === f)}>
              {f}
            </button>
          ))}
        </div>
        <div role="group" aria-label="Vista" className="flex rounded-full border-2 border-azul p-0.5 lg:hidden">
          {(["lista", "mapa"] as const).map((v) => (
            <button key={v} type="button" aria-pressed={vista === v} onClick={() => setVista(v)} className={`min-h-10 cursor-pointer rounded-full px-4 font-bold capitalize ${vista === v ? "bg-azul text-white" : "bg-white text-azul"}`}>
              {v}
            </button>
          ))}
        </div>
      </div>

      <p aria-live="polite" className="sr-only">
        {visibles.length} centros
      </p>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_minmax(0,1fr)]">
        {/* Lista (en móvil se alterna con el mapa) */}
        <ul className={`${vista === "lista" ? "flex" : "hidden"} flex-col gap-4 lg:flex`}>
          {visibles.length === 0 && <li className="text-gris">No hay centros con ese filtro.</li>}
          {visibles.map((c) => {
            const on = c.slug === sel;
            return (
              <li key={c.slug} className="flex min-h-0 flex-1">
                <button type="button" aria-pressed={on} onClick={() => setSel(c.slug)} className={`flex h-full w-full cursor-pointer items-center gap-4 rounded-2xl border-2 p-5 text-left text-azul ${on ? "border-azul bg-hielo" : "border-linea bg-white"}`}>
                  <span aria-hidden="true" className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-celeste">
                    <span className="h-3.5 w-3.5 rounded-full bg-azul" />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="text-xl font-bold">{c.nombre}</span>
                    <span className="text-gris">{c.direccion}</span>
                    <span className="font-bold">{c.telefono}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <div role="region" aria-label="Mapa de centros en La Rioja" className={`${vista === "mapa" ? "block" : "hidden"} relative min-h-140 overflow-hidden rounded-[1.75rem] border border-linea lg:block`}>
          <CentrosMap centros={visibles} sel={sel} onSelect={setSel} />
        </div>

        {/* Ficha */}
        <aside aria-label="Ficha del centro" aria-live="polite" className="flex flex-col overflow-hidden rounded-[1.75rem] bg-azul text-white">
          {cur.foto && (
            <Image
              src={cur.foto}
              alt={`Tienda de primera Ópticos en ${cur.localidad}`}
              width={1672}
              height={941}
              sizes="(min-width: 1024px) 380px, 100vw"
              className="aspect-[16/9] w-full object-cover"
            />
          )}
          <div className="flex flex-1 flex-col gap-4.5 p-8">
          <span className="text-sm font-bold tracking-[0.12em]">TU CENTRO</span>
          <h2 className="text-[2.125rem] leading-tight font-bold">
            <Link href={`/centros/${cur.slug}`} className="text-white no-underline hover:text-white">
              {cur.nombreCorto}
            </Link>
          </h2>
          <dl className="flex flex-col gap-3.5">
            <Dato label="Dirección" icono="direccion"><span className="block h-12">{cur.direccion}</span></Dato>
            <Dato label="Horario" icono="horario">{cur.horario}</Dato>
            <Dato label="Servicios">{cur.servicios.join(" · ")}</Dato>
            <Dato label="Teléfono" icono="telefono">
              <a href={`tel:${cur.tel}`} className="text-[1.375rem] text-white hover:text-white">
                {cur.telefono}
              </a>
            </Dato>
          </dl>
          <div className="mt-auto flex flex-wrap gap-2.5">
            <ButtonLink href={`/pide-cita?centro=${cur.slug}`} variant="light">
              Pide cita
            </ButtonLink>
            <ButtonLink href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`primera Ópticos ${cur.direccion}`)}`} variant="outline-light" target="_blank" rel="noopener">
              Ven a vernos
            </ButtonLink>
          </div>
          </div>
        </aside>
      </div>
    </>
  );
}

function Dato({ label, icono, children }: { label: string; icono?: Icono; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      {icono && <BrandIcon name={icono} size={22} light />}
      <div className="min-w-0">
        <dt className="text-sm">{label}</dt>
        <dd className="font-bold">{children}</dd>
      </div>
    </div>
  );
}
