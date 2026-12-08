import type { Unit } from "./types";
import { unit as u1 } from "./u1";
import { unit as u2 } from "./u2";
import { unit as u3 } from "./u3";
import { unit as u4 } from "./u4";
import { unit as u5 } from "./u5";
import { unit as u6 } from "./u6";
import { unit as u7 } from "./u7";
import { unit as u8 } from "./u8";

export type { Block, Doc, Section, Unit } from "./types";

/** Unidades en orden de cursada. Fuente de verdad de /notes. */
export const UNITS: Unit[] = [u1, u2, u3, u4, u5, u6, u7, u8];

export function getUnit(slug: string): Unit | undefined {
  return UNITS.find((u) => u.slug === slug);
}
