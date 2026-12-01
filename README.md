# primera Ópticos · web (Next.js)

Next.js 16 (App Router) + TypeScript + Tailwind CSS 4. Solo front: los contenidos están en `src/lib/data.ts`, preparados para pasarlos a Payload cuando se defina su alcance.

## Arrancar

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Páginas

| Ruta | Qué es |
| --- | --- |
| `/` | Home (servicios, centros, club, sorteo, comunidad) |
| `/pide-cita` | Flujo de cita en 4 pasos con calendario. Admite `?servicio=` y `?centro=` |
| `/centros` | Buscador, filtros, lista/mapa y ficha del centro |
| `/club`, `/sorteos`, `/comunidad` | Fidelización y contenidos |
| `/l/buzoneo`, `/l/jornada`, `/l/anuncio` | Landings ocultas: sin menú, `noindex` y fuera del sitemap |
| `/accesibilidad`, `/privacidad`, `/cookies`, `/aviso-legal`, `/bases-sorteo` | Páginas de texto |

## Estructura

```
src/
  app/
    (web)/        páginas con cabecera y pie
    (landing)/l/  landings ocultas con layout mínimo
    fonts/        D-DIN-PRO (licencia OFL)
  components/     ui, layout, booking (calendario), centros, comunidad, landing
  lib/data.ts     todo el contenido → futuro Payload
public/brand/     logos del kit de marca
```

## Marca (guía rápida sept. 2026)

Tokens en `src/app/globals.css`: `azul` (301), `celeste` (306, solo acento), `gris` (texto secundario), `linea` (solo líneas), `hielo` (fondo claro), `oro` (solo Tarjeta Oro). Tipografía D-DIN-PRO Regular/Bold, sin cursiva. CTA permitidos: Pide cita, Ven a vernos, Escríbenos, Llámanos al…, Más información.

## Accesibilidad

Control A−/A+ (escala todo en rem y se recuerda), enlace "Saltar al contenido", foco visible, botones de 44 px mínimo, formularios etiquetados, `aria-pressed`/`aria-current` en selecciones y pasos, menú móvil con `aria-expanded`.

## Pendiente

- Textos entre `[CORCHETES]` en `src/lib/data.ts` (direcciones de Calahorra y Arnedo, horarios, ventajas del Club, sorteo…).
- Fotos reales (ahora hay huecos `PhotoPlaceholder`).
- Envío real de formularios y agenda de citas (ver `TODO` en `DemoForm` y `BookingFlow`).
- Mapa real (Google Maps / Leaflet) en `/centros`.
- Página "centros de guía": por definir.
- Conexión con Payload.
