import { describe, expect, it } from "vitest";
import {
  BANK_CUMULATIVE_UF,
  BANK_OFF,
  PART_A_INPUTS,
  bankCapacitance,
  dmmReading,
  dmmText,
  measuredRowFor,
  simulate,
} from "../resonancia-sim";
import { PART_A_MEASURED } from "../measured-data";

const on = (n: number) => BANK_OFF.map((_, i) => i < n);

describe("banco de capacitores 4×2", () => {
  it("las 8 llaves suman 63 µF", () => {
    expect(bankCapacitance(on(8))).toBeCloseTo(63e-6, 12);
    expect(bankCapacitance(on(0))).toBe(0);
  });

  it("n llaves reproducen los valores de la tabla medida", () => {
    for (let n = 1; n <= 8; n++) {
      expect(PART_A_MEASURED.some((r) => r.C === BANK_CUMULATIVE_UF[n])).toBe(
        true,
      );
      expect(bankCapacitance(on(n)) * 1e6).toBeCloseTo(
        BANK_CUMULATIVE_UF[n],
        9,
      );
    }
  });

  it("measuredRowFor devuelve la fila del laboratorio en las condiciones de la Parte A", () => {
    const row = measuredRowFor({ ...PART_A_INPUTS, on: on(4) });
    expect(row?.C).toBe(32);
    expect(measuredRowFor({ ...PART_A_INPUTS, f: 60, on: on(4) })).toBeNull();
  });
});

describe("multímetro", () => {
  const inp = { ...PART_A_INPUTS, on: on(8) };
  const res = simulate(inp);

  it("V, A y Hz leen las magnitudes del circuito", () => {
    expect(dmmReading("V", "R", inp, res).value).toBeCloseTo(res.UR, 9);
    expect(dmmReading("V", "source", inp, res).value).toBe(50);
    expect(dmmReading("A", "R", inp, res).value).toBeCloseTo(res.I, 9);
    expect(dmmReading("Hz", "R", inp, res).value).toBe(50);
  });

  it("Ω y capacidad solo leen sobre el elemento correcto (circuito apagado)", () => {
    const off = { ...inp, energized: false };
    const r0 = simulate(off);
    expect(dmmReading("ohm", "R", off, r0).value).toBe(301);
    expect(dmmReading("ohm", "coil", off, r0).value).toBe(6.3);
    expect(dmmReading("ohm", "C", off, r0).overload).toBe(true);
    expect(dmmReading("C", "C", off, r0).value).toBeCloseTo(63, 9);
    expect(dmmReading("C", "R", off, r0).overload).toBe(true);
  });

  it("formatea 4 dígitos significativos con coma", () => {
    expect(dmmText({ value: 46.2, unit: "V", ac: true, overload: false })).toBe(
      "46,20",
    );
    expect(
      dmmText({ value: 0.1538, unit: "A", ac: true, overload: false }),
    ).toBe("0,154");
    expect(dmmText({ value: null, unit: "Ω", ac: false, overload: true })).toBe(
      "OL",
    );
  });
});

describe("térmica y energización", () => {
  const closed = { ...PART_A_INPUTS, on: on(8) };
  const open = { ...closed, energized: false };

  it("con la térmica abierta no circula corriente ni hay tensión en el circuito", () => {
    const res = simulate(open);
    expect(res.I).toBe(0);
    expect(res.UR).toBe(0);
    expect(dmmReading("V", "R", open, res).value).toBe(0);
  });

  it("Ω y capacidad con el circuito energizado marcan OL y advierten", () => {
    const res = simulate(closed);
    const r = dmmReading("ohm", "R", closed, res);
    expect(r.overload).toBe(true);
    expect(r.energizedWarning).toBe(true);
    expect(dmmReading("C", "C", closed, res).energizedWarning).toBe(true);
  });

  it("con la térmica abierta se mide la resistencia del elemento", () => {
    const res = simulate(open);
    expect(dmmReading("ohm", "R", open, res).value).toBe(301);
    expect(dmmReading("ohm", "coil", open, res).value).toBe(6.3);
    expect(dmmReading("C", "C", open, res).value).toBeCloseTo(63, 9);
  });

  it("sin energía no hay fila medida de referencia", () => {
    expect(measuredRowFor(open)).toBeNull();
  });
});
