import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SOLVED, getSolved } from "@/content/solved";
import { plain } from "@/components/math/Tex";
import { UnitView } from "@/components/notes/UnitView";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return SOLVED.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const doc = getSolved((await params).slug);
  if (!doc) return {};
  return {
    title: `${plain(doc.title)} — Electrotecnia`,
    description: plain(doc.summary),
  };
}

export default async function SolvedPage({ params }: { params: Params }) {
  const { slug } = await params;
  const doc = getSolved(slug);
  if (!doc) notFound();
  const i = SOLVED.indexOf(doc);
  return (
    <UnitView
      unit={doc}
      prev={SOLVED[i - 1]}
      next={SOLVED[i + 1]}
      basePath="/solved"
      eyebrow="Ejercicios resueltos"
    />
  );
}
