/**
 * Simulador de instrumentos del TP1 (resonancia): banco de capacitores,
 * instrumentos analógicos y multímetro digital. Lógica pura, sin React.
 */
import { calcRLC } from "./rlc-engine";
import { PART_A, PART_A_MEASURED, UF } from "./measured-data";
import type { RLCResult } from "./types";

/** El banco es de 4×2 llaves; cada una conecta un capacitor en paralelo. */
export const BANK_SIZE = 8;
/**
 * Capacidad total [µF] según la cantidad de llaves cerradas, tal como se
 * midió en la Parte A (cada capacitor aporta ≈ 7,9 µF; la tabla del
 * laboratorio redondea 5, 6, 7 y 8 llaves a 40, 47, 55 y 63 µF).
 */
export const BANK_CUMULATIVE_UF = [0, 8, 16, 24, 32, 40, 47, 55, 63];
/** Capacidad nominal aproximada de cada capacitor (µF), solo para rotularlo. */
export const BANK_CAP_UF = 63 / BANK_SIZE;

export const BANK_OFF: boolean[] = Array(BANK_SIZE).fill(false);

/** Capacidad total [F] con las llaves en `on` (capacitores en paralelo). */
export function bankCapacitance(on: boolean[]): number {
  return BANK_CUMULATIVE_UF[on.filter(Boolean).length] * UF;
}

/** Puntos donde se pueden apoyar las puntas de un voltímetro o multímetro. */
export type Probe = "source" | "R" | "coil" | "C";
export const PROBES: Probe[] = ["source", "R", "coil", "C"];

export interface SimInputs {
  U: number; // V
  f: number; // Hz
  R: number; // Ω (reóstato)
  on: boolean[]; // llaves del banco
  /** Térmica entre el Variac y el circuito: cerrada = circuito energizado. */
  energized: boolean;
}

export const PART_A_INPUTS: SimInputs = {
  U: PART_A.U,
  f: PART_A.f,
  R: PART_A.R,
  on: BANK_OFF,
  energized: true,
};

export function simulate(inp: SimInputs): RLCResult {
  return calcRLC({
    U: inp.energized ? inp.U : 0,
    f: inp.f,
    R: inp.R,
    RL: PART_A.RL,
    L: PART_A.L,
    C: bankCapacitance(inp.on),
  });
}

/** Tensión eficaz entre las puntas apoyadas en `probe`. */
export function probeVoltage(res: RLCResult, U: number, probe: Probe): number {
  switch (probe) {
    case "source":
      return U;
    case "R":
      return res.UR;
    case "coil":
      return res.UL;
    case "C":
      return res.UC;
  }
}

/** Funciones de la perilla del multímetro. */
export type DmmFunction = "off" | "V" | "A" | "ohm" | "C" | "Hz";
export const DMM_FUNCTIONS: DmmFunction[] = ["off", "V", "ohm", "C", "A", "Hz"];

export interface DmmReading {
  /** Valor numérico en la unidad mostrada; null = "OL" (fuera de rango) o apagado. */
  value: number | null;
  unit: string;
  /** Indicador de corriente alterna (~). */
  ac: boolean;
  overload: boolean;
  /** Se pidió Ω o capacidad con el circuito energizado. */
  energizedWarning?: boolean;
}

/**
 * Lectura del multímetro. Voltaje: entre las puntas. Corriente: se supone
 * intercalado en serie. Resistencia y capacidad: se miden sobre el
 * elemento apoyado (con el circuito desenergizado).
 */
export function dmmReading(
  fn: DmmFunction,
  probe: Probe,
  inp: SimInputs,
  res: RLCResult,
): DmmReading {
  const ol = (unit: string, ac = false): DmmReading => ({
    value: null,
    unit,
    ac,
    overload: true,
  });
  // Ω y capacidad solo se miden con el circuito desenergizado (térmica abierta).
  if ((fn === "ohm" || fn === "C") && inp.energized)
    return { ...ol(fn === "ohm" ? "Ω" : "µF"), energizedWarning: true };
  switch (fn) {
    case "off":
      return { value: null, unit: "", ac: false, overload: false };
    case "V":
      return {
        value: probeVoltage(res, inp.energized ? inp.U : 0, probe),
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
    case "ohm":
      if (probe === "R")
        return { value: inp.R, unit: "Ω", ac: false, overload: false };
      if (probe === "coil")
        return { value: PART_A.RL, unit: "Ω", ac: false, overload: false };
      return ol("Ω");
    case "C":
      if (probe === "C")
        return {
          value: bankCapacitance(inp.on) / UF,
          unit: "µF",
          ac: false,
          overload: false,
        };
      return ol("µF");
  }
}

/** Texto del display: 4 dígitos significativos, coma decimal. */
export function dmmText(r: DmmReading): string {
  if (r.overload) return "OL";
  if (r.value === null) return "";
  const v = Math.abs(r.value);
  const int = v >= 1 ? Math.floor(Math.log10(v)) + 1 : 1;
  const decimals = Math.max(0, Math.min(4 - int, 3));
  return r.value.toFixed(decimals).replace(".", ",");
}

/** ¿Se está en las condiciones de la medición de la Parte A (50 V, 50 Hz, R)? */
export function atPartAConditions(inp: SimInputs): boolean {
  return inp.U === PART_A.U && inp.f === PART_A.f && inp.R === PART_A.R;
}

/** Fila medida en el laboratorio que corresponde a la cantidad de llaves. */
export function measuredRowFor(inp: SimInputs) {
  if (!inp.energized || !atPartAConditions(inp)) return null;
  const nUp = inp.on.filter(Boolean).length;
  const target = BANK_CUMULATIVE_UF[nUp];
  return PART_A_MEASURED.find((r) => r.C === target) ?? null;
}
