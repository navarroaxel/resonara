import Link from "next/link";
import { SubBar } from "@/components/ui/SubBar";
import type { ReactNode } from "react";
import { Rich, Tex } from "@/components/math/Tex";
import type { Block, Doc } from "@/content/apuntes/types";

const BOX: Record<string, { label: string; cls: string }> = {
  def: {
    label: "Definición",
    cls: "border-blue-300 bg-blue-50 dark:border-blue-800 dark:bg-blue-950/40",
  },
  thm: {
    label: "Teorema",
    cls: "border-violet-300 bg-violet-50 dark:border-violet-800 dark:bg-violet-950/40",
  },
  note: {
    label: "Nota",
    cls: "border-neutral-300 bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-900",
  },
  example: {
    label: "Ejemplo",
    cls: "border-emerald-300 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/40",
  },
  warn: {
    label: "Ojo",
    cls: "border-amber-300 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/40",
  },
};

function BlockView({ b }: { b: Block }): ReactNode {
  switch (b.type) {
    case "p":
      return (
        <p className="leading-relaxed">
          <Rich text={b.text} />
        </p>
      );
    case "h3":
      return (
        <h3 className="pt-2 text-base font-semibold">
          <Rich text={b.text} />
        </h3>
      );
    case "eq":
      return (
        <div className="flex items-center justify-center gap-3">
          <div className="min-w-0 flex-1">
            <Tex tex={b.tex} block />
          </div>
          {b.label && (
            <span className="text-xs text-neutral-500 dark:text-neutral-400">
              ({b.label})
            </span>
          )}
        </div>
      );
    case "ul":
    case "ol": {
      const Tag = b.type;
      return (
        <Tag
          className={`space-y-1 pl-5 ${b.type === "ul" ? "list-disc" : "list-decimal"}`}
        >
          {b.items.map((it, i) => (
            <li key={i}>
              <Rich text={it} />
            </li>
          ))}
        </Tag>
      );
    }
    case "box": {
      const s = BOX[b.kind];
      return (
        <aside className={`space-y-2 rounded-lg border-l-4 p-4 ${s.cls}`}>
          <p className="text-xs font-semibold tracking-wide uppercase">
            {s.label}
            {b.title && (
              <span className="normal-case">
                {" "}
                — <Rich text={b.title} />
              </span>
            )}
          </p>
          {b.body.map((x, i) => (
            <BlockView key={i} b={x} />
          ))}
        </aside>
      );
    }
    case "fig":
      return (
        <figure className="space-y-1">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={b.src}
            alt={b.alt}
            loading="lazy"
            className="mx-auto max-h-96 max-w-full rounded bg-white p-1 dark:bg-white"
          />
          {b.caption && (
            <figcaption className="text-center text-xs text-neutral-500 dark:text-neutral-400">
              <Rich text={b.caption} />
            </figcaption>
          )}
        </figure>
      );
    case "table":
      return (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            {b.caption && (
              <caption className="pb-1 text-left text-xs text-neutral-500">
                <Rich text={b.caption} />
              </caption>
            )}
            <thead>
              <tr>
                {b.head.map((h, i) => (
                  <th
                    key={i}
                    className="border-b border-neutral-300 px-2 py-1 text-left font-semibold dark:border-neutral-700"
                  >
                    <Rich text={h} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r, i) => (
                <tr key={i}>
                  {r.map((c, j) => (
                    <td
                      key={j}
                      className="border-b border-neutral-200 px-2 py-1 dark:border-neutral-800"
                    >
                      <Rich text={c} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "link":
      return (
        <Link
          href={b.href}
          className="flex items-center justify-between gap-3 rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-sm font-medium text-blue-700 no-underline transition-colors hover:bg-blue-100 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-300 dark:hover:bg-blue-950"
        >
          <span>
            <Rich text={b.label} />
            {b.hint && (
              <span className="block text-xs font-normal text-blue-600/80 dark:text-blue-300/70">
                <Rich text={b.hint} />
              </span>
            )}
          </span>
          <span aria-hidden>→</span>
        </Link>
      );
  }
}

type NavDoc = Doc & { n?: number };

const BACK: Record<string, string> = {
  "/notes": "Apuntes",
  "/exams": "Exámenes",
  "/solved": "Resueltos",
};

const label = (d: NavDoc) => (
  <Rich text={d.n ? `Unidad ${d.n}: ${d.title}` : d.title} />
);

/** Vista de un documento: unidad de apuntes (`basePath` /notes) u hoja de examen (/exams). */
export function UnitView({
  unit,
  prev,
  next,
  basePath = "/notes",
  eyebrow,
}: {
  unit: NavDoc;
  prev?: NavDoc;
  next?: NavDoc;
  basePath?: string;
  eyebrow?: string;
}) {
  return (
    <>
      <SubBar backHref={basePath} backLabel={BACK[basePath] ?? "Volver"} />
      <div className="mx-auto flex max-w-6xl gap-10 px-4 py-8 sm:px-6">
        <article className="max-w-3xl min-w-0 flex-1 space-y-10 text-sm text-neutral-800 dark:text-neutral-200">
          <header>
            <p className="text-xs font-semibold tracking-wide text-blue-600 uppercase">
              {eyebrow ?? `Unidad ${unit.n}`}
            </p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight">
              <Rich text={unit.title} />
            </h1>
            <p className="mt-2 text-neutral-600 dark:text-neutral-300">
              <Rich text={unit.summary} />
            </p>
          </header>

          {unit.sections.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-20 space-y-4">
              <h2 className="border-b border-neutral-200 pb-1 text-xl font-semibold dark:border-neutral-800">
                <Rich text={s.title} />
              </h2>
              {s.blocks.map((b, i) => (
                <BlockView key={i} b={b} />
              ))}
            </section>
          ))}

          <p className="text-xs text-neutral-500 dark:text-neutral-400">
            Fuente: {unit.sources.join(" · ")} (cátedra de Electrotécnica I, UTN
            FRBA).
          </p>

          <nav className="flex justify-between gap-4 border-t border-neutral-200 pt-4 text-sm dark:border-neutral-800">
            {prev ? (
              <Link
                href={`${basePath}/${prev.slug}`}
                className="text-blue-600 hover:underline"
              >
                ← {label(prev)}
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link
                href={`${basePath}/${next.slug}`}
                className="text-right text-blue-600 hover:underline"
              >
                {label(next)} →
              </Link>
            )}
          </nav>
        </article>

        <aside className="sticky top-20 hidden h-fit w-56 shrink-0 text-sm lg:block">
          <p className="mb-2 text-xs font-semibold tracking-wide text-neutral-500 uppercase">
            En esta unidad
          </p>
          <ul className="space-y-1 border-l border-neutral-200 dark:border-neutral-800">
            {unit.sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="-ml-px block border-l border-transparent pl-3 text-neutral-600 hover:border-blue-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
                >
                  <Rich text={s.title} />
                </a>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </>
  );
}
