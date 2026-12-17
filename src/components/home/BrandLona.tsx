/** Lona de vídeo a sangre. Dos reproductores: el siguiente ya está listo y entra sin fundido. */
export function BrandLona({ lonas }: { lonas: { nombre: string; src: string }[] }) {
  const primero = lonas[0];
  const segundo = lonas[1] ?? lonas[0];

  return (
    <div
      id="lona-marca"
      className="relative aspect-[3/1] w-full overflow-hidden bg-azul"
      data-fuentes={JSON.stringify(lonas.map((lona) => lona.src))}
      data-nombres={JSON.stringify(lonas.map((lona) => lona.nombre))}
    >
      <video
        id="lona-marca-a"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ zIndex: 1 }}
        src={primero.src}
        autoPlay
        muted
        playsInline
        preload="auto"
        aria-label={primero.nombre}
      />
      <video
        id="lona-marca-b"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ zIndex: 0 }}
        src={segundo.src}
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
      />
    </div>
  );
}
