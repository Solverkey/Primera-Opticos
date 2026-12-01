/** Fila continua. Se duplica para que el bucle no se corte. Al pasar el ratón, se detiene. */
export function BrandMarquee({ marcas }: { marcas: string[] }) {
  return (
    <div className="group overflow-hidden">
      <div className="flex w-max animate-marquesina group-hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:animate-none">
        <BrandRow marcas={marcas} />
        <BrandRow marcas={marcas} hidden />
      </div>
    </div>
  );
}

function BrandRow({ marcas, hidden = false }: { marcas: string[]; hidden?: boolean }) {
  return (
    <ul className={`flex shrink-0 items-center ${hidden ? "motion-reduce:hidden" : ""}`} aria-hidden={hidden || undefined}>
      {marcas.map((marca) => (
        <li key={`${hidden ? "b" : "a"}-${marca}`} className="flex items-center px-5 text-lg font-bold whitespace-nowrap">
          <span aria-hidden="true" className="mr-5 inline-block h-2 w-2 rounded-full bg-celeste" />
          {marca}
        </li>
      ))}
    </ul>
  );
}
