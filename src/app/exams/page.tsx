import type { Metadata } from "next";
import Link from "next/link";
import { Rich } from "@/components/math/Tex";
import { EXAM_GROUPS } from "@/content/exams";

export const metadata: Metadata = {
  title: "Exámenes — Electrotecnia",
  description:
    "Teoría y ejercicios de parciales y finales de Electrotécnica I (UTN FRBA).",
};

/** "1P 2026 (27/08/2026)" → título "1P 2026" y fecha "27/08/2026". */
function splitTitle(title: string): { main: string; date?: string } {
  const m = title.match(/^(.*?)\s*\((\d{2}\/\d{2}\/\d{4})\)$/);
  return m ? { main: m[1], date: m[2] } : { main: title };
}

export default function ExamsIndex() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-8 max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight">Exámenes</h1>
        <p className="mt-3 text-neutral-600 dark:text-neutral-300">
          Teoría y ejercicios resueltos de parciales de Electrotécnica I (UTN
          FRBA).
        </p>
      </div>
      {EXAM_GROUPS.map((g) => (
        <section key={g.title} className="mb-10">
          <h2 className="mb-3 text-lg font-semibold">{g.title}</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {g.docs.map((d) => {
              const { main, date } = splitTitle(d.title);
              return (
                <Link
                  key={d.slug}
                  href={`/exams/${d.slug}`}
                  className="rounded-xl border border-neutral-200 bg-white p-5 transition-colors hover:border-blue-400 hover:shadow-sm dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-blue-600"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-xl font-semibold">
                      <Rich text={main} />
                    </h3>
                    {date && (
                      <span className="shrink-0 rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs font-medium text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300">
                        {date}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 line-clamp-3 text-sm text-neutral-600 dark:text-neutral-300">
                    <Rich text={d.summary} />
                  </p>
                </Link>
              );
            })}
          </div>
        </section>
      ))}
    </main>
  );
}
