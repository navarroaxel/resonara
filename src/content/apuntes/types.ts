/**
 * Esquema de los apuntes. Todo texto admite `$...$` (matemática en línea,
 * LaTeX/KaTeX) y `**negrita**`. Las ecuaciones en pantalla van en bloques `eq`.
 * Usar `String.raw` para el LaTeX (sin duplicar las barras invertidas).
 */
export type Block =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "eq"; tex: string; label?: string }
  | { type: "ul" | "ol"; items: string[] }
  | {
      type: "box";
      kind: "def" | "thm" | "note" | "example" | "warn";
      title?: string;
      body: Block[];
    }
  | { type: "fig"; src: string; alt: string; caption?: string }
  | { type: "table"; head: string[]; rows: string[][]; caption?: string }
  /** Enlace a un simulador (`/simulators/...`) o laboratorio (`/labs/...`). */
  | { type: "link"; href: string; label: string; hint?: string };

export interface Section {
  /** kebab-case, único dentro de la unidad (ancla y tabla de contenidos). */
  id: string;
  title: string;
  blocks: Block[];
}

/** Documento con secciones: base de una unidad de apuntes o de una hoja de estudio de examen. */
export interface Doc {
  /** Segmento de URL (p. ej. /notes/<slug> o /exams/<slug>). */
  slug: string;
  title: string;
  /** Una o dos oraciones: de qué trata el documento. */
  summary: string;
  /** Nombres de los PDF de docs/sources de los que sale el contenido. */
  sources: string[];
  sections: Section[];
}

export interface Unit extends Doc {
  n: number;
}
