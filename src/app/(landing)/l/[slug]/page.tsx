import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { landings } from "@/lib/data";
import { LandingView } from "@/components/landing/LandingView";

export function generateStaticParams() {
  return landings.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata(props: PageProps<"/l/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const l = landings.find((x) => x.slug === slug);
  return { title: l ? l.titulo : "primera Ópticos" };
}

export default async function LandingPage(props: PageProps<"/l/[slug]">) {
  const { slug } = await props.params;
  const landing = landings.find((l) => l.slug === slug);
  if (!landing) notFound();
  return <LandingView landing={landing} />;
}
