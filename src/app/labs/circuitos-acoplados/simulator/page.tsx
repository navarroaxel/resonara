"use client";

import { useMemo, useState } from "react";
import { Card } from "@/labs/components/ui/Card";
import { SliderField } from "@/labs/components/sim/SliderField";
import { MetricsGrid, type Metric } from "@/labs/components/sim/MetricsGrid";
import { TransformerDiagram } from "@/labs/components/instruments/TransformerDiagram";
import { FlukeMultimeter } from "@/labs/components/instruments/FlukeMultimeter";
import type { DmmFunction } from "@/labs/lib/resonancia-sim";
import {
  XFMR,
  XFMR_M,
  XPROBES,
  overvoltage,
  simulateX,
  xDmmReading,
  type Bridge,
  type Test,
  type XProbe,
} from "@/labs/lib/transformer-sim";
import { F_LINEA } from "@/labs/lib/transformer-data";
import { fmt } from "@/labs/lib/format";
import { useLanguage } from "@/labs/i18n/LanguageContext";

type Kind = Test["kind"];
const KINDS: Kind[] = ["primary", "secondary", "voltmeter", "ammeter"];

export default function TransformerSimulatorPage() {
  const { t } = useLanguage();
  const [kind, setKind] = useState<Kind>("primary");
  const [bridge, setBridge] = useState<Bridge>("S1");
  const [U, setU] = useState(0);
  const [energized, setEnergized] = useState(true);
  const [showDots, setShowDots] = useState(false);
  const [fn, setFn] = useState<DmmFunction>("V");
  const [probe, setProbe] = useState<XProbe>("secondary");

  const hasBridge = kind === "voltmeter" || kind === "ammeter";
  const test: Test = hasBridge
    ? ({ kind, bridge } as Test)
    : ({ kind } as Test);
  const inp = useMemo(
    () => ({ U, f: F_LINEA, test, energized }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [U, kind, bridge, energized],
  );
  const res = useMemo(() => simulateX(inp), [inp]);
  const hasFree = kind === "voltmeter";
  const probeOk: XProbe = !hasFree && probe === "free" ? "primary" : probe;
  const reading = xDmmReading(fn, probeOk, inp, res);
  const probes = XPROBES.filter((p) => hasFree || p !== "free");

  const metrics: Metric[] = [
    { label: "U", value: fmt(res.Us, 1), unit: "V", accent: "blue" },
    { label: "I", value: fmt(res.I, 3), unit: "A", accent: "red" },
    { label: "U₁", value: fmt(res.Up, 1), unit: "V", accent: "violet" },
    { label: "U₂", value: fmt(res.Us2, 1), unit: "V", accent: "amber" },
    ...(hasFree
      ? [
          {
            label: "U₃",
            value: fmt(res.U3, 1),
            unit: "V",
            accent: "green" as const,
          },
        ]
      : []),
  ];

  const labels = {
    voltmeter: t("resim.meter.v"),
    ammeter: t("resim.meter.a"),
    board: t("resim.board"),
    mains: t("resim.mains"),
    breaker: t("resim.breaker"),
    breakerOn: t("resim.breaker.on"),
    breakerOff: t("resim.breaker.off"),
    source: t("acopl.sim.probe.source"),
    primary: t("acopl.sim.probe.primary"),
    secondary: t("acopl.sim.probe.secondary"),
    free: t("acopl.sim.free"),
    probes: t("resim.fluke.probes"),
    dots: t("acopl.sim.dotsLabel"),
  };

  const btn = (active: boolean) =>
    active
      ? "rounded-lg bg-neutral-900 px-3 py-1 text-xs font-medium text-white dark:bg-neutral-100 dark:text-neutral-900"
      : "rounded-lg border border-neutral-300 px-3 py-1 text-xs hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800";

  return (
    <main className="mx-auto max-w-6xl space-y-5 px-4 py-8 sm:px-6">
      <header>
        <p className="text-xs font-semibold tracking-wide text-blue-600 uppercase">
          {t("acopl.sim.eyebrow")}
        </p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight">
          {t("acopl.sim.title")}
        </h1>
        <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">
          {t("acopl.sim.intro")}
        </p>
      </header>

      <Card title={t("acopl.sim.diagram.title")}>
        <TransformerDiagram
          res={res}
          test={test}
          probe={probeOk}
          onProbe={setProbe}
          breakerOn={energized}
          onBreaker={() => setEnergized((v) => !v)}
          showDots={showDots}
          labels={labels}
        />
        <p className="mt-2 text-xs text-neutral-500 dark:text-neutral-400">
          {t("acopl.sim.diagram.hint")}
        </p>
      </Card>

      <div className="grid gap-5 lg:grid-cols-2">
        <div className="space-y-5">
          <Card title={t("acopl.sim.setup.title")}>
            <div className="flex flex-wrap gap-2">
              {KINDS.map((k) => (
                <button
                  key={k}
                  type="button"
                  aria-pressed={kind === k}
                  className={btn(kind === k)}
                  onClick={() => {
                    setKind(k);
                    if (k === "primary") setProbe("secondary");
                    if (k === "secondary") setProbe("primary");
                    if (k === "voltmeter") setProbe("free");
                    if (k === "ammeter") setProbe("primary");
                  }}
                >
                  {t(`acopl.sim.test.${k}`)}
                </button>
              ))}
            </div>
            {hasBridge && (
              <div className="mt-3 flex items-center gap-2 text-xs">
                <span className="text-neutral-500 dark:text-neutral-400">
                  {t("acopl.sim.bridge")}
                </span>
                {(["S1", "S2"] as Bridge[]).map((b) => (
                  <button
                    key={b}
                    type="button"
                    aria-pressed={bridge === b}
                    className={btn(bridge === b)}
                    onClick={() => setBridge(b)}
                  >
                    {b}
                  </button>
                ))}
              </div>
            )}
            <p className="mt-3 text-xs text-neutral-500 dark:text-neutral-400">
              {t(`acopl.sim.hint.${kind}`)}
            </p>
            <div className="mt-4">
              <SliderField
                label="U"
                unit="V"
                value={U}
                min={0}
                max={130}
                step={0.5}
                display={fmt(U, 1)}
                onChange={setU}
              />
              <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                {t("acopl.sim.src.note")}
              </p>
              {overvoltage(inp) && (
                <p
                  role="alert"
                  className="mt-2 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200"
                >
                  {t("acopl.sim.over")}
                </p>
              )}
            </div>
            <label className="mt-4 flex items-center gap-2 text-xs">
              <input
                type="checkbox"
                checked={showDots}
                onChange={(e) => setShowDots(e.target.checked)}
              />
              {t("acopl.sim.dots")}
            </label>
          </Card>
        </div>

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
                {probes.map((p) => (
                  <button
                    key={p}
                    type="button"
                    aria-pressed={probeOk === p}
                    onClick={() => setProbe(p)}
                    className={btn(probeOk === p)}
                  >
                    {t(`acopl.sim.probe.${p}`)}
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
                {t("resim.fluke.hint")}
              </p>
            </div>
          </div>
        </Card>
      </div>

      <Card title={t("acopl.sim.results.title")}>
        <MetricsGrid metrics={metrics} />
        {showDots && (
          <p className="mt-3 text-xs text-neutral-500 dark:text-neutral-400">
            {t("acopl.sim.results.real")}: L₁ = {fmt(XFMR.L1 * 1000, 0)} mH · L₂
            = {fmt(XFMR.L2 * 1000, 0)} mH · M = {fmt(XFMR_M * 1000, 0)} mH · K ={" "}
            {fmt(XFMR.K, 2)} · R₁ = {fmt(XFMR.R1, 2)} Ω · R₂ = {fmt(XFMR.R2, 2)}{" "}
            Ω
          </p>
        )}
      </Card>
    </main>
  );
}
