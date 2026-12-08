import type { Metadata } from "next";
import Link from "next/link";
import { Rich } from "@/components/math/Tex";
import { UNITS } from "@/content/apuntes";

export const metadata: Metadata = {
  title: "Apuntes — Electrotecnia",
  description:
    "Teoría de Electrotécnica I (UTN FRBA): de corriente continua a circuitos magnéticos.",
};

export default function NotesIndex() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-8 max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight">Apuntes</h1>
        <p className="mt-3 text-neutral-600 dark:text-neutral-300">
          Teoría de la cátedra de Electrotécnica I (UTN FRBA): fórmulas,
          deducciones y enlaces a los simuladores y laboratorios de cada tema.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {UNITS.map((u) => (
          <Link
            key={u.slug}
            href={`/notes/${u.slug}`}
            className="rounded-xl border border-neutral-200 bg-white p-5 transition-colors hover:border-blue-400 hover:shadow-sm dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-blue-600"
          >
            <span className="text-xs font-semibold tracking-wide text-blue-600 uppercase">
              Unidad {u.n}
            </span>
            <h2 className="mt-2 text-xl font-semibold">
              <Rich text={u.title} />
            </h2>
            <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-300">
              <Rich text={u.summary} />
            </p>
          </Link>
        ))}
      </div>
    </main>
  );
}
