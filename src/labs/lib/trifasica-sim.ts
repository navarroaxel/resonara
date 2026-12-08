/**
 * Lecturas del multímetro del simulador del TP3 (trifásica): se apoyan en el
 * resultado de `solveStar`. Lógica pura, sin React.
 */
import type { DmmFunction, DmmReading } from "./resonancia-sim";
import {
  abs,
  capacitanceFor,
  type ReactiveKind,
  type StarResult,
} from "./three-phase-engine";
import { F_LINEA } from "./three-phase-engine";

/** Dónde se apoyan las puntas: fase de la carga, tensión de línea, desplazamiento del neutro o elemento reactivo. */
export type TriProbe =
  "UR" | "US" | "UT" | "URS" | "UST" | "UTR" | "UN" | "reactive";
export const TRI_PROBES: TriProbe[] = [
  "UR",
  "US",
  "UT",
  "URS",
  "UST",
  "UTR",
  "UN",
  "reactive",
];

export interface TriMeasureCtx {
  res: StarResult;
  R: number;
  reactive: ReactiveKind;
  X: number;
  neutral: boolean;
  /** ITM cerrado: el circuito está energizado. */
  energized: boolean;
}

const LINE: TriProbe[] = ["URS", "UST", "UTR"];

function volts(p: TriProbe, res: StarResult): number {
  switch (p) {
    case "UR":
      return abs(res.Uload.R);
    case "US":
    case "reactive":
      return abs(res.Uload.S);
    case "UT":
      return abs(res.Uload.T);
    case "URS":
      return abs(res.Uline.RS);
    case "UST":
      return abs(res.Uline.ST);
    case "UTR":
      return abs(res.Uline.TR);
    case "UN":
      return abs(res.UN);
  }
}

export function triDmmReading(
  fn: DmmFunction,
  p: TriProbe,
  ctx: TriMeasureCtx,
): DmmReading {
  const ol = (unit: string, ac = false): DmmReading => ({
    value: null,
    unit,
    ac,
    overload: true,
  });
  const val = (value: number, unit: string, ac = false): DmmReading => ({
    value,
    unit,
    ac,
    overload: false,
  });
  if ((fn === "ohm" || fn === "C") && ctx.energized)
    return { ...ol(fn === "ohm" ? "Ω" : "µF"), energizedWarning: true };
  const hasReactive = ctx.reactive !== "none";
  switch (fn) {
    case "off":
      return { value: null, unit: "", ac: false, overload: false };
    case "V":
      return val(volts(p, ctx.res), "V", true);
    case "A": {
      // El multímetro se intercala en serie con el elemento apoyado.
      if (LINE.includes(p)) return ol("A", true);
      if (p === "UR") return val(abs(ctx.res.I.R), "A", true);
      if (p === "UT") return val(abs(ctx.res.I.T), "A", true);
      if (p === "US") return val(abs(ctx.res.I.S), "A", true);
      if (p === "UN") return val(abs(ctx.res.IN), "A", true);
      // rama reactiva: corriente = U_S' / |X|
      return hasReactive && ctx.X > 0
        ? val(abs(ctx.res.Uload.S) / ctx.X, "A", true)
        : val(0, "A", true);
    }
    case "Hz":
      return val(ctx.energized && ctx.res.Us.R.re !== 0 ? F_LINEA : 0, "Hz");
    case "ohm": {
      // El inductor ideal es un cortocircuito en continua: anula la R de la fase S.
      const rS = ctx.reactive === "inductor" ? 0 : ctx.R;
      if (p === "UR" || p === "UT") return val(ctx.R, "Ω");
      if (p === "US") return val(rS, "Ω");
      if (p === "URS") return val(ctx.R + rS, "Ω");
      if (p === "UST") return val(rS + ctx.R, "Ω");
      if (p === "UTR") return val(2 * ctx.R, "Ω");
      if (p === "UN") return ctx.neutral ? val(0, "Ω") : ol("Ω");
      // rama reactiva: inductor ideal = 0 Ω; capacitor = circuito abierto
      return ctx.reactive === "inductor" ? val(0, "Ω") : ol("Ω");
    }
    case "C":
      if (ctx.reactive === "capacitor" && (p === "reactive" || p === "US"))
        return val(capacitanceFor(ctx.X) * 1e6, "µF");
      return ol("µF");
  }
}
