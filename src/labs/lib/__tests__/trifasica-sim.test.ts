import { describe, expect, it } from "vitest";
import { solveStar } from "../three-phase-engine";
import { triDmmReading, type TriMeasureCtx } from "../trifasica-sim";

const mk = (over: Partial<TriMeasureCtx> = {}): TriMeasureCtx => {
  const base = {
    R: 123,
    reactive: "capacitor" as const,
    X: 199,
    neutral: false,
    energized: true,
  };
  const c = { ...base, ...over };
  const U = c.energized ? { R: 221, S: 221, T: 224 } : { R: 0, S: 0, T: 0 };
  return {
    ...c,
    res: solveStar({
      U,
      R: c.R,
      reactive: c.reactive,
      X: c.X,
      neutral: c.neutral,
    }),
  };
};

describe("trifasica-sim", () => {
  it("tensión de fase y de línea", () => {
    const m = mk({ reactive: "none" });
    expect(triDmmReading("V", "UR", m).value).toBeGreaterThan(220);
    expect(triDmmReading("V", "URS", m).value).toBeGreaterThan(375);
  });
  it("sin neutro y con carga desequilibrada aparece U_N; con neutro es 0", () => {
    expect(triDmmReading("V", "UN", mk()).value).toBeGreaterThan(20);
    expect(triDmmReading("V", "UN", mk({ neutral: true })).value).toBeCloseTo(
      0,
      6,
    );
  });
  it("ITM abierto: 0 V y Ω / capacidad se miden; energizado marca OL con aviso", () => {
    const off = mk({ energized: false });
    expect(triDmmReading("V", "UR", off).value).toBeCloseTo(0, 6);
    expect(triDmmReading("ohm", "UR", off).value).toBe(123);
    expect(triDmmReading("C", "reactive", off).value).toBeCloseTo(16, 0);
    expect(triDmmReading("ohm", "UR", mk()).energizedWarning).toBe(true);
  });
  it("corriente del neutro con neutro cerrado", () => {
    expect(
      triDmmReading("A", "UN", mk({ neutral: true })).value,
    ).toBeGreaterThan(0.5);
  });
  it("Ω con inductor: es un cortocircuito y anula la R de la fase S", () => {
    const m = mk({ energized: false, reactive: "inductor" });
    expect(triDmmReading("ohm", "reactive", m).value).toBe(0);
    expect(triDmmReading("ohm", "US", m).value).toBe(0);
    expect(triDmmReading("ohm", "URS", m).value).toBe(123);
    expect(triDmmReading("ohm", "UST", m).value).toBe(123);
    expect(triDmmReading("ohm", "UTR", m).value).toBe(246);
  });
});
