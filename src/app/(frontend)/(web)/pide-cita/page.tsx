import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingFlow } from "@/components/booking/BookingFlow";
import { FloatingGlasses } from "@/components/decor/FloatingGlasses";

export const metadata: Metadata = {
  title: "Pide cita",
  description: "Reserva tu cita en primera Ópticos: elige servicio, centro, día y hora.",
};

export default function PideCitaPage(props: PageProps<"/pide-cita">) {
  return (
    <div className="relative overflow-hidden bg-hielo">
      <FloatingGlasses />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-7 px-6 pt-10 pb-20">
        <h1 className="text-[2.5rem] leading-tight font-bold">Pide tu cita</h1>
        {/* Los parámetros ?servicio=&centro= solo se conocen en cada petición */}
        <Suspense fallback={<div className="min-h-96 rounded-3xl bg-white" aria-hidden="true" />}>
          <BookingFromParams searchParams={props.searchParams} />
        </Suspense>
      </div>
    </div>
  );
}

async function BookingFromParams({ searchParams }: { searchParams: PageProps<"/pide-cita">["searchParams"] }) {
  const sp = await searchParams;
  const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
  return <BookingFlow initialServicio={first(sp.servicio)} initialCentro={first(sp.centro)} />;
}
