import { describe, expect, it } from "vitest";
import katex from "katex";
import { UNITS } from "../index";
import { EXAMS } from "../../exams";
import { SOLVED } from "../../solved";
import type { Block } from "../types";

function* walk(blocks: Block[]): Generator<Block> {
  for (const b of blocks) {
    yield b;
    if (b.type === "box") yield* walk(b.body);
  }
}

/** Todo el LaTeX de un bloque: [tex, displayMode]. */
function mathOf(b: Block): [string, boolean][] {
  const inline = (s: string): [string, boolean][] =>
    [...s.replace(/\\\$/g, "").matchAll(/\$([^$]+)\$/g)].map((m) => [
      m[1],
      false,
    ]);
  switch (b.type) {
    case "p":
    case "h3":
      return inline(b.text);
    case "eq":
      return [[b.tex, true]];
    case "ul":
    case "ol":
      return b.items.flatMap(inline);
    case "box":
      return b.title ? inline(b.title) : [];
    case "table":
      return [...b.head, ...b.rows.flat()].flatMap(inline);
    case "link":
      return [b.label, b.hint ?? ""].flatMap(inline);
    case "fig":
      return b.caption ? inline(b.caption) : [];
    default:
      return [];
  }
}

describe("apuntes", () => {
  it("tiene 8 unidades con slug y n únicos y consecutivos", () => {
    expect(UNITS.map((u) => u.n)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    expect(new Set(UNITS.map((u) => u.slug)).size).toBe(UNITS.length);
  });

  const docs = [
    ...UNITS.map((u) => ({ u, name: `unidad ${u.n}` })),
    ...EXAMS.map((u) => ({ u, name: `examen ${u.slug}` })),
    ...SOLVED.map((u) => ({ u, name: `resuelto ${u.slug}` })),
  ];
  for (const { u, name } of docs) {
    describe(name, () => {
      it("tiene contenido, fuentes y ids de sección únicos", () => {
        expect(u.title).not.toBe("(pendiente)");
        expect(u.sections.length).toBeGreaterThan(0);
        expect(u.sources.length).toBeGreaterThan(0);
        const ids = u.sections.map((s) => s.id);
        expect(new Set(ids).size).toBe(ids.length);
      });

      it("todo el LaTeX compila en KaTeX (sin errores)", () => {
        for (const s of u.sections)
          for (const b of walk(s.blocks))
            for (const [tex, display] of mathOf(b))
              expect(
                () =>
                  katex.renderToString(tex, {
                    displayMode: display,
                    throwOnError: true,
                    strict: "ignore",
                  }),
                `${u.slug}/${s.id}: ${tex}`,
              ).not.toThrow();
      });

      it("los enlaces apuntan a rutas internas y las figuras existen", async () => {
        const { existsSync } = await import("node:fs");
        for (const s of u.sections)
          for (const b of walk(s.blocks)) {
            if (b.type === "link")
              expect(b.href, `${u.slug}/${s.id}`).toMatch(
                /^\/(simulators|labs|notes|exams|solved)\/[a-z0-9/-]+$/,
              );
            if (b.type === "fig")
              expect(
                existsSync(`public${b.src}`),
                `${u.slug}/${s.id}: ${b.src}`,
              ).toBe(true);
          }
      });
    });
  }
});
