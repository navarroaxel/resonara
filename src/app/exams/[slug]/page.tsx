import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EXAMS, getExam } from "@/content/exams";
import { plain } from "@/components/math/Tex";
import { UnitView } from "@/components/notes/UnitView";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return EXAMS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const doc = getExam((await params).slug);
  if (!doc) return {};
  return {
    title: `${plain(doc.title)} — Electrotecnia`,
    description: plain(doc.summary),
  };
}

export default async function ExamPage({ params }: { params: Params }) {
  const { slug } = await params;
  const doc = getExam(slug);
  if (!doc) notFound();
  const i = EXAMS.indexOf(doc);
  return (
    <UnitView
      unit={doc}
      prev={EXAMS[i - 1]}
      next={EXAMS[i + 1]}
      basePath="/exams"
      eyebrow="Exámenes"
    />
  );
}
