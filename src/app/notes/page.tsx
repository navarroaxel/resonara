import type { Metadata } from "next";
import Link from "next/link";
import { Rich } from "@/components/math/Tex";
import { UNITS } from "@/content/apuntes";
import { IndexHeader, UnitTag } from "@/components/ui/IndexHeader";

export const metadata: Metadata = {
  title: "Apuntes — Electrotecnia",
  description:
    "Teoría de Electrotécnica I (UTN FRBA): de corriente continua a circuitos magnéticos.",
};

export default function NotesIndex() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <IndexHeader titleKey="notesIndexTitle" introKey="notesIndexIntro" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {UNITS.map((u) => (
          <Link
            key={u.slug}
            href={`/notes/${u.slug}`}
            className="rounded-xl border border-neutral-200 bg-white p-5 transition-colors hover:border-blue-400 hover:shadow-sm dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-blue-600"
          >
            <UnitTag n={u.n} />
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
