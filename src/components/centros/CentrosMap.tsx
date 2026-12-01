"use client";

import { useEffect, useRef, useState } from "react";
import type { Map as LeafletMap, Marker } from "leaflet";
import type { Centro } from "@/lib/data";
import "leaflet/dist/leaflet.css";

/** Mapa real de La Rioja. Al pulsar un centro, se selecciona en la lista y en la ficha. */
export function CentrosMap({ centros, sel, onSelect }: { centros: Centro[]; sel: string; onSelect: (slug: string) => void }) {
  const el = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const markers = useRef<Map<string, Marker>>(new Map());
  const onSelectRef = useRef(onSelect);
  const vistos = useRef("");
  const [listo, setListo] = useState(false);

  onSelectRef.current = onSelect;

  useEffect(() => {
    const node = el.current;
    if (!node) return;
    let map: LeafletMap | undefined;
    let observer: ResizeObserver | undefined;
    let cancelled = false;

    (async () => {
      const L = await import("leaflet");
      if (cancelled || !el.current) return;
      map = L.map(el.current, { scrollWheelZoom: false }).setView([42.34, -2.22], 9);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(map);
      mapRef.current = map;
      observer = new ResizeObserver(() => map?.invalidateSize());
      observer.observe(el.current);
      setListo(true);
    })();

    return () => {
      cancelled = true;
      observer?.disconnect();
      map?.remove();
      mapRef.current = null;
      markers.current.clear();
      setListo(false);
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!listo || !map) return;
    let cancelled = false;

    (async () => {
      const L = await import("leaflet");
      if (cancelled) return;
      const slugs = new Set(centros.map((c) => c.slug));
      for (const [slug, marker] of markers.current) {
        if (!slugs.has(slug)) {
          marker.remove();
          markers.current.delete(slug);
        }
      }
      for (const c of centros) {
        const icon = L.divIcon({
          className: "po-pin",
          html: pin(c.nombreCorto, c.slug === sel),
          iconSize: [148, 68],
          iconAnchor: [74, 68],
        });
        const ya = markers.current.get(c.slug);
        if (ya) {
          ya.setIcon(icon);
          ya.setLatLng([c.coords.lat, c.coords.lng]);
        } else {
          const marker = L.marker([c.coords.lat, c.coords.lng], { icon, keyboard: true, alt: c.nombreCorto })
            .addTo(map)
            .on("click", () => onSelectRef.current(c.slug));
          markers.current.set(c.slug, marker);
        }
      }
      const firma = centros.map((c) => c.slug).join();
      if (firma !== vistos.current && centros.length > 0) {
        vistos.current = firma;
        map.fitBounds(
          L.latLngBounds(centros.map((c) => [c.coords.lat, c.coords.lng])),
          { padding: [56, 56], maxZoom: 13 },
        );
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [centros, sel, listo]);

  return <div ref={el} className="absolute inset-0" />;
}

function pin(nombre: string, on: boolean) {
  const fondo = on ? "#004b87" : "#fff";
  const texto = on ? "#fff" : "#004b87";
  return `<div style="display:flex;flex-direction:column;align-items:center;gap:4px;font-family:inherit">
    <span style="border:2px solid #004b87;border-radius:999px;background:${fondo};color:${texto};font-weight:700;padding:6px 14px;white-space:nowrap;line-height:1.2">${nombre}</span>
    <span style="width:18px;height:18px;border-radius:999px;background:#004b87;border:5px solid #00b9e4;box-sizing:border-box"></span>
  </div>`;
}
