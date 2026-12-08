"use client";

import { useState } from "react";
import { Card } from "@/labs/components/ui/Card";
import { ChartTabs } from "@/labs/components/sim/ChartTabs";
import { DataTable } from "@/labs/components/sim/DataTable";
import { MetricsGrid, type Metric } from "@/labs/components/sim/MetricsGrid";
import { PhasorDiagram } from "@/labs/components/sim/PhasorDiagram";
import { SliderField } from "@/labs/components/sim/SliderField";
import { TrifasicaDiagram } from "@/labs/components/instruments/TrifasicaDiagram";
import { FlukeMultimeter } from "@/labs/components/instruments/FlukeMultimeter";
import type { DmmFunction } from "@/labs/lib/resonancia-sim";
import {
  TRI_PROBES,
  triDmmReading,
  type TriProbe,
} from "@/labs/lib/trifasica-sim";
import { renderSub } from "@/labs/components/ui/Sub";
import { useLanguage } from "@/labs/i18n/LanguageContext";
import { fmt } from "@/labs/lib/format";
import { useTrifasica, type State } from "@/labs/store/trifasica-store";
import {
  abs,
  arg,
  capacitanceFor,
  inductanceFor,
  solveStar,
  type ReactiveKind,
} from "@/labs/lib/three-phase-engine";
import {
  casoById,
  R_FASE,
  U_RED,
  X_BANCO,
  type Caso,
} from "@/labs/lib/trifasica-data";
import { phasorFromResult } from "@/labs/lib/trifasica-view";

const SYM = { R: 221, S: 221, T: 221 } as const;
const ELEMENTS: ReactiveKind[] = ["none", "capacitor", "inductor"];

/** The measured test that this configuration reproduces, if any. */
function matchingCaso(s: State): Caso | null {
  if (s.net !== "ensayo" || s.R !== R_FASE) return null;
  if (s.reactive === "none") return casoById(s.neutral ? "eq-cn" : "eq-sn");
  if (s.reactive === "capacitor" && Math.abs(s.X - X_BANCO) <= 1)
    return casoById(s.neutral ? "des-cn" : "des-sn");
  return null;
}

export default function SimuladorPage() {
  const { t } = useLanguage();
  const { state, dispatch } = useTrifasica();
  const [energized, setEnergized] = useState(true);
  const [fn, setFn] = useState<DmmFunction>("V");
  const [probe, setProbe] = useState<TriProbe>("UN");
  const r = solveStar({
    U: !energized
      ? { R: 0, S: 0, T: 0 }
      : state.net === "ensayo"
        ? { ...U_RED }
        : { ...SYM },
    R: state.R,
    reactive: state.reactive,
    X: state.X,
    neutral: state.neutral,
  });
  const probeOk: TriProbe =
    probe === "reactive" && state.reactive === "none" ? "UN" : probe;
  const reading = triDmmReading(fn, probeOk, {
    res: r,
    R: state.R,
    reactive: state.reactive,
    X: state.X,
    neutral: state.neutral,
    energized,
  });
  const ref = energized ? matchingCaso(state) : null;
  const phases = ["R", "S", "T"] as const;

  const metrics: Metric[] = [
    {
      label: "U_R'/U_S'/U_T'",
      value: phases.map((p) => fmt(abs(r.Uload[p]), 0)).join(" / "),
      unit: "V",
      accent: "blue",
    },
    {
      label: "I_R/I_S/I_T",
      value: phases.map((p) => fmt(abs(r.I[p]), 2)).join(" / "),
      unit: "A",
      accent: "red",
    },
    {
      label: t("tri.sim.res.UN"),
      value:
        abs(r.UN) < 0.005
          ? "0 V"
          : `${fmt(abs(r.UN), 1)} V ∠ ${fmt(arg(r.UN), 0)}°`,
      accent: "violet",
    },
    {
      label: t("tri.sim.res.IN"),
      value:
        abs(r.IN) < 0.005
          ? "0 A"
          : `${fmt(abs(r.IN), 2)} A ∠ ${fmt(arg(r.IN), 0)}°`,
      accent: "amber",
    },
    {
      label: t("tri.sim.res.W"),
      value: `${fmt(r.W1, 0)} + ${fmt(r.W2, 0)} = ${fmt(r.WT, 0)}`,
      unit: "W",
      accent: "green",
    },
    {
      label: t("tri.sim.res.PT"),
      value: fmt(r.PT, 0),
      unit: "W",
      accent: "green",
    },
  ];
  const aronOk = Math.abs(r.WT - r.PT) < 0.5;
  const equiv =
    state.reactive === "capacitor"
      ? t("tri.sim.equiv.C").replace(
          "{v}",
          fmt(capacitanceFor(state.X) * 1e6, 1),
        )
      : state.reactive === "inductor"
        ? t("tri.sim.equiv.L").replace("{v}", fmt(inductanceFor(state.X), 2))
        : null;

  const cmpRows: React.ReactNode[][] | null = ref
    ? [
        [
          renderSub("U_R' / U_S' / U_T' [V]"),
          ref.U.map((u) => fmt(u, 0)).join(" / "),
          phases.map((p) => fmt(abs(r.Uload[p]), 0)).join(" / "),
        ],
        [
          renderSub("I_R / I_S / I_T [A]"),
          ref.I.map((i) => fmt(i, 2)).join(" / "),
          phases.map((p) => fmt(abs(r.I[p]), 2)).join(" / "),
        ],
        ref.neutral
          ? [
              renderSub("I_N [A]"),
              ref.IN === 0 ? "≈ 0" : fmt(ref.IN ?? NaN, 2),
              fmt(abs(r.IN), 2),
            ]
          : [renderSub("U_N [V]"), fmt(ref.UN ?? NaN, 1), fmt(abs(r.UN), 1)],
        [renderSub("W_T [W]"), fmt(ref.WT, 0), fmt(r.WT, 0)],
      ]
    : null;

  return (
    <main className="mx-auto max-w-6xl space-y-5 px-4 py-8 sm:px-6">
      <header>
        <p className="text-xs font-semibold tracking-wide text-blue-600 uppercase">
          {t("tri.sim.eyebrow")}
        </p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight">
          {t("tri.sim.title")}
        </h1>
        <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">
          {t("tri.sim.intro")}
        </p>
        <p
          role="note"
          className="mt-3 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm font-medium text-amber-900 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-200"
        >
          {t("tri.sim.banner")}
        </p>
      </header>

      <Card title={t("tri.sim.diagram.title")}>
        <TrifasicaDiagram
          res={r}
          probe={probeOk}
          onProbe={setProbe}
          breakerOn={energized}
          onBreaker={() => setEnergized((v) => !v)}
          neutral={state.neutral}
          onNeutral={() =>
            dispatch({ type: "SET_NEUTRAL", value: !state.neutral })
          }
          reactive={state.reactive}
          reactiveLabel={
            state.reactive === "capacitor"
              ? `C = ${fmt(capacitanceFor(state.X) * 1e6, 1)} µF`
              : `L = ${fmt(inductanceFor(state.X), 2)} H`
          }
          labels={{
            board: t("resim.board"),
            breaker: t("resim.breaker"),
            mains: t("tri.sim.mains"),
            breakerOn: t("resim.breaker.on"),
            breakerOff: t("resim.breaker.off"),
            probes: t("resim.fluke.probes"),
            ammeter: t("tri.sim.ammeter"),
            wattmeter: t("tri.sim.wattmeter"),
            coil: t("tri.sim.coil"),
            neutral: t("tri.sim.neutral"),
            neutralOpen: t("tri.sim.neutral.open"),
            neutralClosed: t("tri.sim.neutral.closed"),
            load: t("tri.sim.load"),
            UR: t("tri.sim.probe.UR"),
            US: t("tri.sim.probe.US"),
            UT: t("tri.sim.probe.UT"),
            URS: t("tri.sim.probe.URS"),
            UST: t("tri.sim.probe.UST"),
            UTR: t("tri.sim.probe.UTR"),
            UN: t("tri.sim.probe.UN"),
            reactive: t("tri.sim.probe.reactive"),
          }}
        />
        <p className="mt-2 text-xs text-neutral-500 dark:text-neutral-400">
          {t("tri.sim.diagram.hint")}
        </p>
      </Card>

      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-2">
        <Card title={t("tri.sim.card.load")}>
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => dispatch({ type: "PRESET_EQUIL" })}
                className="rounded-lg border border-neutral-200 px-3 py-1.5 text-sm font-medium dark:border-neutral-700"
              >
                {t("tri.sim.preset.equil")}
              </button>
              <button
                type="button"
                onClick={() => dispatch({ type: "PRESET_BANCO" })}
                className="rounded-lg border border-neutral-200 px-3 py-1.5 text-sm font-medium dark:border-neutral-700"
              >
                {t("tri.sim.preset.banco")}
              </button>
            </div>
            <ChartTabs<ReactiveKind>
              tabs={ELEMENTS.map((k) => ({
                key: k,
                label: t(`tri.sim.element.${k}`),
              }))}
              active={state.reactive}
              label={t("tri.sim.element")}
              onChange={(k) => dispatch({ type: "SET_REACTIVE", value: k })}
            />
            {state.reactive !== "none" ? (
              <div className="space-y-1">
                <SliderField
                  label={t("tri.sim.X")}
                  unit="Ω"
                  value={state.X}
                  min={50}
                  max={800}
                  step={1}
                  display={fmt(state.X, 0)}
                  onChange={(v) => dispatch({ type: "SET_X", value: v })}
                />
                {equiv ? (
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    {equiv}
                  </p>
                ) : null}
              </div>
            ) : null}
            <SliderField
              label={t("tri.sim.R")}
              unit="Ω"
              value={state.R}
              min={60}
              max={300}
              step={1}
              display={fmt(state.R, 0)}
              onChange={(v) => dispatch({ type: "SET_R", value: v })}
            />
            <ChartTabs<State["net"]>
              tabs={[
                { key: "ensayo", label: t("tri.sim.net.ensayo") },
                { key: "sym", label: t("tri.sim.net.sym") },
              ]}
              active={state.net}
              label={t("tri.sim.net")}
              onChange={(k) => dispatch({ type: "SET_NET", value: k })}
            />
          </div>
        </Card>
        <Card title={t("resim.fluke.title")}>
          <div className="grid items-start gap-4 sm:grid-cols-[220px_1fr]">
            <FlukeMultimeter
              fn={fn}
              onFn={setFn}
              reading={reading}
              labels={{ title: "Fluke", knob: t("resim.fluke.knob") }}
            />
            <div className="space-y-2 text-sm">
              <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                {t("resim.fluke.probes")}
              </p>
              <div className="flex flex-wrap gap-2">
                {TRI_PROBES.filter(
                  (p) => p !== "reactive" || state.reactive !== "none",
                ).map((p) => (
                  <button
                    key={p}
                    type="button"
                    aria-pressed={probe === p}
                    onClick={() => setProbe(p)}
                    className={
                      probe === p
                        ? "rounded-lg bg-neutral-900 px-3 py-1 text-xs font-medium text-white dark:bg-neutral-100 dark:text-neutral-900"
                        : "rounded-lg border border-neutral-300 px-3 py-1 text-xs hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800"
                    }
                  >
                    {t(`tri.sim.probe.${p}`)}
                  </button>
                ))}
              </div>
              {reading.energizedWarning && (
                <p
                  role="alert"
                  className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200"
                >
                  {t("resim.fluke.energized")}
                </p>
              )}
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                {t("tri.sim.fluke.hint")}
              </p>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-2">
        <Card title={t("tri.sim.card.phasor")}>
          <PhasorDiagram data={phasorFromResult(r)} />
        </Card>
        <div className="space-y-5">
          <Card title={t("tri.sim.card.results")}>
            <MetricsGrid metrics={metrics} />
            <p
              className={
                aronOk
                  ? "mt-3 text-sm text-green-700 dark:text-green-400"
                  : "mt-3 text-sm text-amber-700 dark:text-amber-400"
              }
            >
              {aronOk ? t("tri.sim.res.aronOk") : t("tri.sim.res.aronBad")}
            </p>
          </Card>

          <Card title={t("tri.sim.cmp.title")}>
            {cmpRows ? (
              <DataTable
                columns={[
                  { label: t("tri.ens.cmp.quantity") },
                  { label: t("tri.ens.cmp.measured") },
                  { label: t("tri.sim.cmp.simulated") },
                ]}
                rows={cmpRows}
              />
            ) : (
              <p className="text-sm text-neutral-500 dark:text-neutral-400">
                {t("tri.sim.cmp.none")}
              </p>
            )}
          </Card>
        </div>
      </div>

      <Card title={t("tri.sim.limits.title")}>
        <ul className="list-disc space-y-1 pl-5 text-sm text-neutral-700 dark:text-neutral-300">
          {[
            "tri.sim.limits.item1",
            "tri.sim.limits.item2",
            "tri.sim.limits.item3",
          ].map((k) => (
            <li key={k}>{t(k)}</li>
          ))}
        </ul>
      </Card>
    </main>
  );
}
