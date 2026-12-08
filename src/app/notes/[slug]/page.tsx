import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { UNITS, getUnit } from "@/content/apuntes";
import { plain } from "@/components/math/Tex";
import { UnitView } from "@/components/notes/UnitView";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return UNITS.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const unit = getUnit((await params).slug);
  if (!unit) return {};
  return {
    title: `Unidad ${unit.n}: ${plain(unit.title)} — Electrotecnia`,
    description: plain(unit.summary),
  };
}

export default async function UnitPage({ params }: { params: Params }) {
  const { slug } = await params;
  const unit = getUnit(slug);
  if (!unit) notFound();
  const i = UNITS.indexOf(unit);
  return <UnitView unit={unit} prev={UNITS[i - 1]} next={UNITS[i + 1]} />;
}
