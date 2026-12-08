import type { Doc } from "../apuntes/types";
import {
  doc as t2p,
  docEstrella,
  docAron,
  docAlineal,
  docCampoRotante,
} from "./t2p";
import { T1P_DOCS } from "./t1p";
import { doc as p2016 } from "./p2016";
import { doc as r2016 } from "./r2016";
import { doc as p2022 } from "./p2022";
import { doc as r2022 } from "./r2022";
import { doc as pp2026 } from "./primer-parcial-2026";
import { doc as pp2025 } from "./primer-parcial-2025";
import { doc as pp2023 } from "./primer-parcial-2023";
import { doc as pp2022 } from "./primer-parcial-2022";
import { doc as rp2016a } from "./recuperatorio-1p-2016-11";
import { doc as rp2016b } from "./recuperatorio-1p-2016-12a";
import { doc as rp2016c } from "./recuperatorio-1p-2016-12b";
import { doc as rp2017 } from "./recuperatorio-1p-2017";

export interface ExamGroup {
  title: string;
  docs: Doc[];
}

/** Agrupación de /exams: teoría y ejercicios de parciales. */
export const EXAM_GROUPS: ExamGroup[] = [
  { title: "Teoría 1P", docs: T1P_DOCS },
  {
    title: "Teoría 2P",
    docs: [t2p, docEstrella, docAron, docAlineal, docCampoRotante],
  },
  {
    title: "1P — Primer parcial (unidades 1 a 5)",
    docs: [pp2026, pp2025, pp2023, pp2022, rp2016a, rp2016b, rp2016c, rp2017],
  },
  {
    title: "2P — Segundo parcial (unidades 6 a 8)",
    docs: [p2016, r2016, p2022, r2022],
  },
];

/** Lista plana en orden de aparición (para anterior/siguiente). */
export const EXAMS: Doc[] = EXAM_GROUPS.flatMap((g) => g.docs);

export function getExam(slug: string): Doc | undefined {
  return EXAMS.find((d) => d.slug === slug);
}
