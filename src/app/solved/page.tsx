import type { Metadata } from "next";
import Link from "next/link";
import { Rich } from "@/components/math/Tex";
import { SOLVED_GROUPS } from "@/content/solved";

export const metadata: Metadata = {
  title: "Ejercicios resueltos — Electrotecnia",
  description:
    "Ejercicios resueltos paso a paso de las guías de problemas de Electrotécnica I (UTN FRBA).",
};

export default function SolvedIndex() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-8 max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight">
          Ejercicios resueltos
        </h1>
        <p className="mt-3 text-neutral-600 dark:text-neutral-300">
          Ejercicios de las guías de problemas resueltos paso a paso, con
          diagramas y verificación numérica.
        </p>
      </div>
      {SOLVED_GROUPS.map((g) => (
        <section key={g.title} className="mb-10">
          <h2 className="mb-3 text-lg font-semibold">{g.title}</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {g.docs.map((d) => (
              <Link
                key={d.slug}
                href={`/solved/${d.slug}`}
                className="rounded-xl border border-neutral-200 bg-white p-5 transition-colors hover:border-blue-400 hover:shadow-sm dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-blue-600"
              >
                <h3 className="text-xl font-semibold">
                  <Rich text={d.title} />
                </h3>
                <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-300">
                  <Rich text={d.summary} />
                </p>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
