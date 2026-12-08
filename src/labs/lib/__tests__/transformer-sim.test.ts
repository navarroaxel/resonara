import { describe, expect, it } from "vitest";
import {
  XFMR,
  XFMR_M,
  simulateX,
  xDmmReading,
  type XInputs,
} from "../transformer-sim";

const base: XInputs = {
  U: 110,
  f: 50,
  test: { kind: "primary" },
  energized: true,
};
const w = 2 * Math.PI * 50;

describe("transformer-sim", () => {
  it("Conexión I: L1 y M se recuperan de las lecturas", () => {
    const r = simulateX(base);
    expect(r.Up).toBeCloseTo(110, 6);
    expect(110 / (w * r.I)).toBeCloseTo(XFMR.L1, 1);
    expect(r.Us2 / (w * r.I)).toBeCloseTo(XFMR_M, 6);
    expect(r.Us2).toBeGreaterThan(55);
    expect(r.Us2).toBeLessThan(65);
  });
  it("Conexión II recupera L2 y la misma M", () => {
    const r = simulateX({ ...base, U: 63.5, test: { kind: "secondary" } });
    expect(63.5 / (w * r.I)).toBeCloseTo(XFMR.L2, 1);
    expect(r.Up / (w * r.I)).toBeCloseTo(XFMR_M, 6);
  });
  it("método del amperímetro: el puente aditivo (S2) consume menos corriente", () => {
    const a = simulateX({
      ...base,
      U: 30,
      test: { kind: "ammeter", bridge: "S2" },
    });
    const s = simulateX({
      ...base,
      U: 30,
      test: { kind: "ammeter", bridge: "S1" },
    });
    expect(a.I).toBeLessThan(s.I);
  });
  it("método del voltímetro: U3 = U1 + U2 con puente S2, |U1 − U2| con S1", () => {
    const sum = simulateX({
      ...base,
      U: 60,
      test: { kind: "voltmeter", bridge: "S2" },
    });
    const dif = simulateX({
      ...base,
      U: 60,
      test: { kind: "voltmeter", bridge: "S1" },
    });
    expect(sum.U3).toBeGreaterThan(sum.Up);
    expect(dif.U3).toBeLessThan(dif.Up);
    expect(dif.U3).toBeCloseTo(Math.abs(dif.Up - dif.Us2), 0);
  });
  it("ITM abierta: sin tensión ni corriente; Ω se puede medir", () => {
    const off = { ...base, energized: false };
    const r = simulateX(off);
    expect(r.I).toBe(0);
    expect(xDmmReading("V", "primary", off, r).value).toBe(0);
    expect(xDmmReading("ohm", "primary", off, r).value).toBe(XFMR.R1);
    expect(xDmmReading("ohm", "free", off, r).overload).toBe(true);
    expect(
      xDmmReading("ohm", "primary", base, simulateX(base)).energizedWarning,
    ).toBe(true);
  });
});
