<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Resonara — project context

Multi-simulator educational tool. Fully client-side Next.js 16 App Router app. No server-side data fetching, no middleware, no async request APIs.

## Site map

Five sections, all under one header (`SiteHeader`) and one global footer (root `layout.tsx`):

| Route         | Section                                                                                                  |
| ------------- | -------------------------------------------------------------------------------------------------------- |
| `/`           | Home                                                                                                     |
| `/notes`      | Course notes (8 units), `/notes/[slug]`; content in `src/content/apuntes/u1..u8.ts`                      |
| `/solved`     | Solved problem-set exercises (starting with GP Unit 4, ex. 409); content in `src/content/solved/`        |
| `/exams`      | Exam study material: theory sheets and solved exercises from past exams; content in `src/content/exams/` |
| `/labs`       | Lab assignments ported from the sibling `voltio` project (TP1–TP4)                                       |
| `/simulators` | Simulators (table below)                                                                                 |

### Casio programs (`/casio-programs`)

Spanish page about the fx-9860G / fx-9750GII programs of `../casio-electrotecnia` (POLIARM, TRIFAS, POLITRI): download links point to that repo's latest GitHub release (`releases/latest/download/<NAME>.g1m` and `casio-electrotecnia.zip`; pushing a `vX.Y.Z` tag there publishes it), plus worked examples. Linked from the home page, not from the header menu.

### Simulators (`/simulators/*`)

| Route                      | Simulator                                                     | Store                      |
| -------------------------- | ------------------------------------------------------------- | -------------------------- |
| `/simulators/dc`           | DC Kirchhoff (3-mesh)                                         | `dc-store.tsx`             |
| `/simulators/rc-dc`        | RC DC transient                                               | `rc-dc-store.tsx`          |
| `/simulators/ac`           | AC RLC series/parallel                                        | `rlc-store.tsx`            |
| `/simulators/kirchhoff-ac` | AC mesh analysis                                              | `kirchhoff-ac-store.tsx`   |
| `/simulators/three-phase`  | Three-phase RST                                               | `three-phase-store.tsx`    |
| `/simulators/magnetic`     | Magnetic coupling (transformer)                               | `magnetic-store.tsx`       |
| `/simulators/loci`         | Geometric loci — parallel RLC resonance (11-step walkthrough) | `ui-store.tsx` (lang only) |

Check `src/components/ui/SimulatorNav.tsx` for the authoritative SIMULATORS array.

### Notes (`/notes`)

- Content is typed data (`src/content/apuntes/types.ts`), not MDX. Text accepts `$...$` inline KaTeX and `**bold**`; display math is an `eq` block. Rendered by `src/components/notes/UnitView.tsx`, math by `src/components/math/Tex.tsx` (KaTeX).
- Always write subscripts in LaTeX (`$C_n$`, `$X_L$`), never plain `Cn`/`XL` or Unicode subscripts — including `link` labels/hints (they go through `Rich`).
- Notes are Spanish-only (source material is Spanish); UI chrome around them is bilingual.
- Figures live in `public/apuntes/uN/`. Prefer **SVG** (vector PDFs cropped with `pdftocairo -svg` after setting the page box, then `svgo`); use PNG only when the PDF figure is itself raster or a stacked composite.
- `npx vitest run src/content` compiles all LaTeX in strict mode and checks ids, links and figures.
- Source PDFs are in `docs/sources/` (untracked on purpose — never commit `docs/`).

### Exams (`/exams`)

- Same typed block schema and renderer as notes (`Doc` in `src/content/apuntes/types.ts`, `UnitView`). Registry and grouping in `src/content/exams/index.ts` (`EXAM_GROUPS`); one page per theory question (`teoria-2p*`) and one per exam: first-partial exams (`primer-parcial-2022/2023/2025/2026`, `recuperatorio-1p-*`) and second-partial exams (`parcial-2016`, `recuperatorio-2016`, `parcial-2022`, `recuperatorio-2022`). Exam circuits are redrawn as hand-written SVG, never the photo.
- Solutions are verified numerically in Python; every ambiguous reading of an exam photo is stated in a `warn` box ("Interpretación del enunciado"). Never publish the exam photos themselves (they carry a student's name and ID): only cropped circuit diagrams in `public/exams/<slug>/`.
- Sources are photos/PDFs under `docs/sources/` (untracked).

### Labs (`/labs`)

- Ported from `../voltio` into `src/labs/` (`lib`, `store`, `i18n`, `components`) to avoid clashing with Resonara's own `lib/`, `store/` and engines. Routes in `src/app/labs/`; sub-nav in `src/labs/components/ui/LabNav.tsx`.
- `src/labs/i18n/LanguageContext.tsx` is a shim: language lives in Resonara's `useUI()` store; it only resolves the lab dictionaries (`src/labs/i18n/dict/*`). `src/labs/store/ui-store.tsx` only observes the `.dark` class for canvas redraws.
- Lab data/measurement invariants (estimated values, Fluke captures, simulation banner) are documented in the voltio project's `AGENTS.md`; they still apply. Fluke captures are in `public/labs/poliarmonicas/capturas/`.

## Architecture

- **State**: each simulator has its own React Context + `useReducer` store under `src/store/`. One `dispatch` call recalculates all derived results immediately — no async state.
- **Engine**: `src/lib/rlc-engine.ts` is pure TypeScript (no React). All RLC circuit math lives here. Test it directly with Vitest.
- **Charts**: all charts use Canvas 2D only. No charting library. Each chart is a `useEffect` that redraws on state change.
- **Dark mode**: class-based (`.dark` on `<html>`). Tailwind v4 needs `@custom-variant dark (&:where(.dark, .dark *))` in `globals.css` — already present. Do not use `dark:` classes without this.
- **i18n**: flat `T[lang][key]` object in `src/lib/i18n.ts`. `t(lang, key)` helper. Lang is stored in the UI store (`ui-store.tsx`). All user-visible strings must have keys in both `es` and `en`.
- **Footer**: `src/components/ui/Footer.tsx` is a `'use client'` component that reads `lang` from the UI store and renders the academic credit and related-project links. Add footer strings to `i18n.ts`, not hardcoded.

## Key invariants

- `ComponentFlags { hasL, hasC }` — when a component is disabled, its reactance is zeroed (XL=0, BL=0), never divided by zero.
- `fmt(n, decimals)` returns `'—'` for non-finite values (NaN fr/Q when components are missing). Use it instead of `.toFixed()` for any derived metric.
- Engine functions accept `flags` as an optional third parameter with `DEFAULT_FLAGS = { hasL: true, hasC: true }` so existing call sites without flags continue to work.
- All canvas draws read `window.matchMedia('(prefers-color-scheme: dark)')` inside `useEffect` — correct because the effect runs client-side after the `.dark` class is applied.

## Testing

`npm test` runs `src/lib/__tests__/rlc-engine.test.ts` — 6 unit tests for series and parallel engines. Keep them green. Do not mock the engine in component tests; prefer testing the engine directly.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
