/**
 * Simulador del TP2 (circuitos acoplados): transformador monofásico con dos
 * bobinados (L1, L2, M y resistencias óhmicas), puentes de bornes y puntas del
 * multímetro. Lógica pura, sin React.
 *
 * Bornes: primario P1–P2, secundario S1–S2. La polaridad real (bornes
 * homólogos) es P1 y S2 y se le oculta al alumno: es lo que el ensayo debe
 * descubrir. Convención de puntos: una corriente que entra por los bornes
 * homólogos de ambos bobinados produce flujos que se suman.
 */
import type { DmmFunction, DmmReading } from "./resonancia-sim";
import { F_LINEA } from "./transformer-data";

/** Bobinado de 110 V (primario) y de 63,5 V (secundario) del Virason de 2000 VA. */
export const XFMR = {
  R1: 0.35, // Ω
  R2: 0.12, // Ω
  L1: 1.1, // H
  L2: 0.367, // H  (≈ L1·(63,5/110)²)
  K: 0.96,
  U1N: 110, // V
  U2N: 63.5, // V
} as const;
export const XFMR_M = XFMR.K * Math.sqrt(XFMR.L1 * XFMR.L2);

/** Ensayo armado en el tablero. */
export type Test =
  | { kind: "primary" } // Parte A, Conexión I: primario excitado, secundario abierto
  | { kind: "secondary" } // Parte A, Conexión II: secundario excitado, primario abierto
  | { kind: "voltmeter"; bridge: Bridge } // B: primario excitado + puente, secundario abierto
  | { kind: "ammeter"; bridge: Bridge }; // B: primario y secundario en serie por el puente

/** Puente entre P2 y el borne S1 (I) o S2 (II) del secundario. */
export type Bridge = "S1" | "S2";

/** Puntos donde se apoyan las puntas del multímetro. */
export type XProbe = "source" | "primary" | "secondary" | "free";
export const XPROBES: XProbe[] = ["source", "primary", "secondary", "free"];

export interface XInputs {
  U: number; // V, salida del Variac
  f: number; // Hz
  test: Test;
  energized: boolean; // ITM cerrada
}

export const XDEFAULT: XInputs = {
  U: 0,
  f: F_LINEA,
  test: { kind: "primary" },
  energized: true,
};

type C = { re: number; im: number };
const c = (re: number, im = 0): C => ({ re, im });
const add = (a: C, b: C): C => c(a.re + b.re, a.im + b.im);
const mul = (a: C, b: C): C =>
  c(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re);
const div = (a: C, b: C): C => {
  const d = b.re * b.re + b.im * b.im;
  return c((a.re * b.re + a.im * b.im) / d, (a.im * b.re - a.re * b.im) / d);
};
const abs = (a: C) => Math.hypot(a.re, a.im);

export interface XResult {
  /** Corriente de la fuente [A]. */
  I: number;
  /** Tensión de la fuente (voltímetro fijo) [V]. */
  Us: number;
  /** Tensión en bornes del primario / secundario [V]. */
  Up: number;
  Us2: number;
  /** Tensión entre P1 y el borne libre del secundario [V] (puente). */
  U3: number;
}

/** ¿Qué bobinado se alimenta y con qué sentido de recorrido de la corriente? */
export function simulateX(inp: XInputs): XResult {
  const w = 2 * Math.PI * inp.f;
  const { R1, R2, L1, L2 } = XFMR;
  const M = XFMR_M;
  const U = inp.energized ? inp.U : 0;
  const zero = { I: 0, Us: U, Up: 0, Us2: 0, U3: 0 };
  if (!(U > 0) || !(w > 0)) return zero;
  const Z1 = c(R1, w * L1);
  const Z2 = c(R2, w * L2);
  const jwM = c(0, w * M);
  const V = c(U);

  switch (inp.test.kind) {
    case "primary":
    case "voltmeter": {
      // Secundario abierto: solo circula corriente por el primario.
      const I = div(V, Z1);
      const e2 = mul(jwM, I); // V(S2) − V(S1), S2 es el borne homólogo
      const Up = abs(V);
      const Us2 = abs(e2);
      let U3 = 0;
      if (inp.test.kind === "voltmeter") {
        // Puente P2–S2: V(P1) − V(S1) = U1 + e2 (se suman); puente P2–S1: se restan.
        U3 =
          inp.test.bridge === "S2"
            ? abs(add(V, e2))
            : abs(add(V, mul(c(-1), e2)));
      }
      return { I: abs(I), Us: U, Up, Us2, U3 };
    }
    case "secondary": {
      const I = div(V, Z2);
      const e1 = mul(jwM, I);
      return { I: abs(I), Us: U, Up: abs(e1), Us2: abs(V), U3: 0 };
    }
    case "ammeter": {
      // Serie P1→P2→puente→secundario. Entrar por S2 (homólogo) = aditivo.
      const sign = inp.test.bridge === "S2" ? 1 : -1;
      const Zt = add(add(Z1, Z2), mul(c(2 * sign), jwM));
      const I = div(V, Zt);
      const Up = abs(mul(add(Z1, mul(c(sign), jwM)), I));
      const Us2 = abs(mul(add(Z2, mul(c(sign), jwM)), I));
      return { I: abs(I), Us: U, Up, Us2, U3: U };
    }
  }
}

/** Tensión leída con las puntas en `probe`. */
export function xProbeVoltage(res: XResult, probe: XProbe): number {
  switch (probe) {
    case "source":
      return res.Us;
    case "primary":
      return res.Up;
    case "secondary":
      return res.Us2;
    case "free":
      return res.U3;
  }
}

/** Camino conductor entre las puntas con el circuito desenergizado. */
export function xProbeResistance(test: Test, probe: XProbe): number | null {
  if (probe === "primary") return XFMR.R1;
  if (probe === "secondary") return XFMR.R2;
  if (probe === "free") {
    // P1 → P2 → puente → secundario hasta el borne libre: R1 + R2 si hay puente.
    return test.kind === "voltmeter" ? XFMR.R1 + XFMR.R2 : null;
  }
  return null;
}

export function xDmmReading(
  fn: DmmFunction,
  probe: XProbe,
  inp: XInputs,
  res: XResult,
): DmmReading {
  const ol = (unit: string): DmmReading => ({
    value: null,
    unit,
    ac: false,
    overload: true,
  });
  if ((fn === "ohm" || fn === "C") && inp.energized)
    return { ...ol(fn === "ohm" ? "Ω" : "µF"), energizedWarning: true };
  switch (fn) {
    case "off":
      return { value: null, unit: "", ac: false, overload: false };
    case "V":
      return {
        value: xProbeVoltage(res, probe),
        unit: "V",
        ac: true,
        overload: false,
      };
    case "A":
      return { value: res.I, unit: "A", ac: true, overload: false };
    case "Hz":
      return {
        value: inp.energized && inp.U > 0 ? inp.f : 0,
        unit: "Hz",
        ac: false,
        overload: false,
      };
    case "ohm": {
      const r = xProbeResistance(inp.test, probe);
      return r === null
        ? ol("Ω")
        : { value: r, unit: "Ω", ac: false, overload: false };
    }
    case "C":
      return ol("µF");
  }
}

/** Tensión nominal del bobinado que se alimenta, para avisar de sobretensión. */
export function overvoltage(inp: XInputs): boolean {
  const k = inp.test.kind;
  if (!inp.energized) return false;
  if (k === "secondary") return inp.U > XFMR.U2N * 1.05;
  if (k === "ammeter") return false;
  return inp.U > XFMR.U1N * 1.05;
}
