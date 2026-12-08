"use client";

import { useMemo, useState } from "react";
import { Card } from "@/labs/components/ui/Card";
import { SliderField } from "@/labs/components/sim/SliderField";
import { MetricsGrid, type Metric } from "@/labs/components/sim/MetricsGrid";
import { CircuitDiagram } from "@/labs/components/instruments/CircuitDiagram";
import { CapBank } from "@/labs/components/instruments/CapBank";
import { FlukeMultimeter } from "@/labs/components/instruments/FlukeMultimeter";
import {
  BANK_CUMULATIVE_UF,
  BANK_OFF,
  PART_A_INPUTS,
  PROBES,
  dmmReading,
  measuredRowFor,
  simulate,
  type DmmFunction,
  type Probe,
} from "@/labs/lib/resonancia-sim";
import { PART_A, UF } from "@/labs/lib/measured-data";
import { resonantC } from "@/labs/lib/rlc-engine";
import { fmt } from "@/labs/lib/format";
import { useLanguage } from "@/labs/i18n/LanguageContext";

export default function SimuladorPage() {
  const { t } = useLanguage();
  const [U, setU] = useState<number>(PART_A_INPUTS.U);
  const [f, setF] = useState<number>(PART_A_INPUTS.f);
  const [R, setR] = useState<number>(PART_A_INPUTS.R);
  const [on, setOn] = useState<boolean[]>(BANK_OFF);
  const [energized, setEnergized] = useState(true);
  const [fn, setFn] = useState<DmmFunction>("V");
  const [probe, setProbe] = useState<Probe>("C");

  const inp = useMemo(
    () => ({ U, f, R, on, energized }),
    [U, f, R, on, energized],
  );
  const res = useMemo(() => simulate(inp), [inp]);
  const reading = dmmReading(fn, probe, inp, res);
  const measured = measuredRowFor(inp);
  const nOn = on.filter(Boolean).length;

  const toggle = (i: number) =>
    setOn((prev) => prev.map((v, j) => (j === i ? !v : v)));
  const cRes = resonantC(PART_A.L, f) / UF;

  const metrics: Metric[] = [
    {
      label: "C",
      value: fmt(BANK_CUMULATIVE_UF[nOn], 0),
      unit: "µF",
      accent: "green",
    },
    { label: "I", value: fmt(res.I, 3), unit: "A", accent: "red" },
    { label: "U_R", value: fmt(res.UR, 1), unit: "V", accent: "blue" },
    { label: "U_L", value: fmt(res.UL, 2), unit: "V", accent: "red" },
    { label: "U_C", value: fmt(res.UC, 1), unit: "V", accent: "green" },
    { label: "P", value: fmt(res.P, 1), unit: "W", accent: "violet" },
  ];

  return (
    <main className="mx-auto max-w-6xl space-y-5 px-4 py-8 sm:px-6">
      <header>
        <p className="text-xs font-semibold tracking-wide text-blue-600 uppercase">
          {t("resim.eyebrow")}
        </p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight">
          {t("resim.title")}
        </h1>
        <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">
          {t("resim.intro")}
        </p>
      </header>

      <Card title={t("resim.diagram.title")}>
        <CircuitDiagram
          res={res}
          U={energized ? U : 0}
          on={on}
          probe={probe}
          onProbe={setProbe}
          onToggle={toggle}
          breakerOn={energized}
          onBreaker={() => setEnergized((v) => !v)}
          labels={{
            voltmeter: t("resim.meter.v"),
            wattmeter: t("resim.meter.w"),
            ammeter: t("resim.meter.a"),
            board: t("resim.board"),
            mains: t("resim.mains"),
            breaker: t("resim.breaker"),
            breakerOn: t("resim.breaker.on"),
            breakerOff: t("resim.breaker.off"),
            source: t("resim.probe.source"),
            R: t("resim.probe.R"),
            coil: t("resim.probe.coil"),
            C: t("resim.probe.C"),
            bank: t("resim.bank.name"),
            probes: t("resim.fluke.probes"),
            wattVoltage: t("resim.diagram.wattV"),
          }}
        />
        <p className="mt-2 text-xs text-neutral-500 dark:text-neutral-400">
          {t("resim.diagram.hint")}
        </p>
      </Card>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="space-y-5">
          <Card title={t("resim.bank.title")}>
            <CapBank
              on={on}
              onToggle={toggle}
              labels={{
                title: t("resim.bank.name"),
                switchOn: t("resim.bank.on"),
                switchOff: t("resim.bank.off"),
              }}
            />
            <div className="mt-3 flex flex-wrap gap-2 text-xs">
              <button
                type="button"
                className="rounded-lg border border-neutral-300 px-2 py-1 hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800"
                onClick={() => setOn(BANK_OFF)}
              >
                {t("resim.bank.allOff")}
              </button>
              <button
                type="button"
                className="rounded-lg border border-neutral-300 px-2 py-1 hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800"
                onClick={() => setOn(BANK_OFF.map(() => true))}
              >
                {t("resim.bank.allOn")}
              </button>
              <span className="ml-auto self-center text-neutral-500 dark:text-neutral-400">
                {nOn}/8 · {fmt(BANK_CUMULATIVE_UF[nOn], 0)} µF
              </span>
            </div>
          </Card>

          <Card title={t("resim.source.title")}>
            <div className="grid gap-3 sm:grid-cols-3">
              <SliderField
                label="U"
                unit="V"
                value={U}
                min={0}
                max={100}
                step={1}
                display={fmt(U, 0)}
                onChange={setU}
              />
              <SliderField
                label="f"
                unit="Hz"
                value={f}
                min={20}
                max={200}
                step={1}
                display={fmt(f, 0)}
                onChange={setF}
              />
              <SliderField
                label="R"
                unit="Ω"
                value={R}
                min={50}
                max={500}
                step={1}
                display={fmt(R, 0)}
                onChange={setR}
              />
            </div>
            <p className="mt-2 text-xs text-neutral-500 dark:text-neutral-400">
              {t("resim.source.note")} {fmt(cRes, 1)} µF
            </p>
          </Card>
        </div>

        <div className="space-y-5">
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
                  {PROBES.map((p) => (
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
                      {t(`resim.probe.${p}`)}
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
      </div>

      <Card title={t("resim.results.title")}>
        <MetricsGrid metrics={metrics} />
        {measured ? (
          <p className="mt-3 text-xs text-neutral-500 dark:text-neutral-400">
            {t("resim.results.measured")}: I = {fmt(measured.I, 3)} A · U
            <sub>R</sub> = {fmt(measured.UR, 1)} V · U<sub>L</sub> ={" "}
            {fmt(measured.UL, 2)} V · U<sub>C</sub> = {fmt(measured.UC, 1)} V ·
            P = {fmt(measured.P, 1)} W
          </p>
        ) : (
          <p className="mt-3 text-xs text-neutral-500 dark:text-neutral-400">
            {t("resim.results.noRef")}
          </p>
        )}
      </Card>
    </main>
  );
}
