import type { Doc } from "../apuntes/types";
import { doc as ej409 } from "./ej409";

export interface SolvedGroup {
  title: string;
  docs: Doc[];
}

/** Ejercicios resueltos de las guías de problemas, por unidad. */
export const SOLVED_GROUPS: SolvedGroup[] = [
  { title: "Unidad 4 — Resonancia", docs: [ej409] },
];

export const SOLVED: Doc[] = SOLVED_GROUPS.flatMap((g) => g.docs);

export function getSolved(slug: string): Doc | undefined {
  return SOLVED.find((d) => d.slug === slug);
}
