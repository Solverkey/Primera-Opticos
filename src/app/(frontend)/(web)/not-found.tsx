import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-start gap-5 px-6 py-24">
      <h1 className="text-5xl font-bold">No encontramos esta página</h1>
      <p className="text-lg text-gris">Puede que haya cambiado de dirección.</p>
      <ButtonLink href="/">Más información</ButtonLink>
    </div>
  );
}
