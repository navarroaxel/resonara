import type { Doc, Section } from "../apuntes/types";
import { doc as pp2026 } from "./primer-parcial-2026";
import { doc as pp2025 } from "./primer-parcial-2025";
import { doc as pp2023 } from "./primer-parcial-2023";
import { doc as pp2022 } from "./primer-parcial-2022";
import { doc as rp2016a } from "./recuperatorio-1p-2016-11";
import { doc as rp2016b } from "./recuperatorio-1p-2016-12a";
import { doc as rp2016c } from "./recuperatorio-1p-2016-12b";
import { doc as rp2017 } from "./recuperatorio-1p-2017";

/**
 * Teoría 1P: las preguntas teóricas (y los desarrollos tipo «muestre la
 * metodología») que aparecen en los exámenes de 1P, agrupadas por tema.
 * Reutiliza las secciones de las hojas de examen (una sola fuente de verdad).
 */

const U3 = ["UNIDAD N°3 CIRCUITOS DE CORRIENTE ALTERNA versión 03.pdf"];
const U4 = [
  "UNIDAD N°4 Lugares geométricos versión 06.pdf",
  "UNIDAD N°4 RESONANCIA versión 05.pdf",
];
const U5 = ["UNIDAD N°5 Circuitos con acoplamiento magnético Rev.01 2021.pdf"];

/** Toma una sección de un examen con otro id y título. */
function take(src: Doc, id: string, newId: string, title: string): Section {
  const sec = src.sections.find((s) => s.id === id);
  if (!sec) throw new Error(`${src.slug}: sin sección ${id}`);
  return { ...sec, id: newId, title };
}

export const docPotencia: Doc = {
  slug: "teoria-1p-potencia",
  title: "Potencia en régimen sinusoidal",
  summary:
    "Potencia instantánea, activa y reactiva: carga inductiva pura y carga R-L, con oscilograma y significado físico de $P$ y $Q$.",
  sources: U3,
  sections: [
    take(pp2026, "ej3", "carga-inductiva-pura", "Carga inductiva pura"),
    take(rp2016c, "ej3", "carga-r-l", "Carga R-L, $Z=f(R;L)$"),
  ],
};

export const docResonanciaSerie: Doc = {
  slug: "teoria-1p-resonancia-serie",
  title: "Resonancia serie",
  summary:
    "Resonancia serie a tensiones: definición, frecuencia de resonancia, magnitudes características, esquema fasorial y factor de mérito.",
  sources: U4,
  sections: [
    take(pp2026, "ej4", "resonancia-serie", "Resonancia serie a tensiones"),
  ],
};

export const docFactorPotencia: Doc = {
  slug: "teoria-1p-factor-de-potencia",
  title: "Factor de potencia",
  summary:
    "Factor de potencia: análisis y corrección, cálculo de $Q$ y $C$, ventajas e inconvenientes en las instalaciones.",
  sources: U3,
  sections: [
    take(
      pp2025,
      "ej4",
      "factor-de-potencia",
      "Factor de potencia: análisis y corrección",
    ),
    take(pp2023, "ej2", "deduccion-de-c", "Deducción de $C$ y consecuencias"),
  ],
};

export const docAutoinductancia: Doc = {
  slug: "teoria-1p-autoinductancia",
  title: "Autoinductancia e inductancia mutua",
  summary:
    "Definición de autoinductancia, ley de Ampère, obtención de $L_1$, $L_2$ y $M$ y expresión de la mutua en función de las propias.",
  sources: U5,
  sections: [
    take(
      pp2023,
      "ej4",
      "autoinductancia-ampere",
      "Autoinductancia, ley de Ampère e inductancia mutua",
    ),
    take(
      rp2016a,
      "ej2",
      "autoinductancia-l1-re",
      "Autoinductancia: definición, $L_1$ y $R_e$",
    ),
  ],
};

export const docPuntosHomologos: Doc = {
  slug: "teoria-1p-puntos-homologos",
  title: "Puntos homólogos",
  summary:
    "Determinación de los puntos homólogos con corriente continua y con corriente alterna (amperímetro): conceptos, circuitos y métodos.",
  sources: U5,
  sections: [
    take(
      rp2016a,
      "ej3",
      "puntos-homologos",
      "Puntos homólogos con continua y con alterna",
    ),
  ],
};

export const docFasores: Doc = {
  slug: "teoria-1p-fasores",
  title: "Representación fasorial",
  summary:
    "Por qué se usan fasores para tensiones y corrientes senoidales y cómo se calcula en régimen permanente sinusoidal.",
  sources: U3,
  sections: [
    take(
      rp2016b,
      "ej2",
      "fasores-1",
      "Representación fasorial de magnitudes senoidales",
    ),
    take(
      rp2017,
      "ej2",
      "fasores-2",
      "Representación fasorial de funciones senoidales",
    ),
  ],
};

export const docTransformador: Doc = {
  slug: "teoria-1p-transformador",
  title: "Ecuaciones del transformador",
  summary:
    "Ecuaciones circuitales del transformador, impedancia de entrada y conservación de la potencia aparente.",
  sources: U5,
  sections: [
    take(
      pp2022,
      "ej3",
      "ecuaciones-transformador",
      "Ecuaciones circuitales, $Z_{in}$ y potencia aparente",
    ),
  ],
};

export const docLugares: Doc = {
  slug: "teoria-1p-lugares-geometricos",
  title: "Lugares geométricos",
  summary:
    "Método de inversión en el plano complejo aplicado a un circuito serie con un elemento variable: lugares de $Z$, $Y$, $I$ y $S$, con ejemplo numérico.",
  sources: U4,
  sections: [
    take(pp2023, "ej3", "lugar-r-x", "Lugar geométrico del circuito serie R-X"),
    take(
      rp2016b,
      "ej1",
      "lugar-l-variable-1",
      "Circuito R-L con $L$ variable (ejemplo 1)",
    ),
    take(
      rp2017,
      "ej1",
      "lugar-l-variable-2",
      "Circuito R-L con $L$ variable (ejemplo 2)",
    ),
  ],
};

export const T1P_DOCS: Doc[] = [
  docPotencia,
  docResonanciaSerie,
  docFactorPotencia,
  docAutoinductancia,
  docPuntosHomologos,
  docFasores,
  docTransformador,
  docLugares,
];
