"use client";

import { fmt } from "@/labs/lib/format";
import type { Test, XProbe, XResult } from "@/labs/lib/transformer-sim";
import { BoardBreaker, Meter, VariacBox } from "./diagram-parts";

const TOP = 90;
const BOT = 332;
const PX = 470; // bobinado primario
const SX = 574; // bobinado secundario
const Y1 = 120; // bornes superiores
const Y2 = 290; // bornes inferiores

type Labels = Record<
  | "source"
  | "primary"
  | "secondary"
  | "free"
  | "probes"
  | "voltmeter"
  | "ammeter"
  | "breaker"
  | "board"
  | "mains"
  | "breakerOn"
  | "breakerOff"
  | "dots",
  string
>;

const halo = {
  stroke: "var(--diagram-bg, white)",
  strokeWidth: 4,
  paintOrder: "stroke",
} as const;

/** Bobinado vertical de n medias espiras que abomba hacia `dir`. */
function coil(x: number, dir: 1 | -1) {
  const n = 6;
  const r = (Y2 - Y1) / (2 * n);
  let d = `M ${x} ${Y1}`;
  for (let i = 0; i < n; i++)
    d += ` a ${r} ${r} 0 0 ${dir === 1 ? 1 : 0} 0 ${2 * r}`;
  return d;
}

/**
 * Montaje del TP2: tablero con ITM, Variac, voltímetro y amperímetro fijos y el
 * transformador con sus cuatro bornes. Las puntas del multímetro se apoyan
 * haciendo clic en el bobinado, la fuente o el par de bornes libres.
 */
export function TransformerDiagram({
  res,
  test,
  probe,
  onProbe,
  breakerOn,
  onBreaker,
  showDots,
  labels,
}: {
  res: XResult;
  test: Test;
  probe: XProbe;
  onProbe: (p: XProbe) => void;
  breakerOn: boolean;
  onBreaker: () => void;
  showDots: boolean;
  labels: Labels;
}) {
  const wire = {
    stroke: "currentColor",
    strokeWidth: 2,
    fill: "none",
  } as const;
  const bridge =
    test.kind === "voltmeter" || test.kind === "ammeter" ? test.bridge : null;
  const secExcited = test.kind === "secondary";
  const series = test.kind === "ammeter";

  // Alimentación: va a P1 (o a S1 si se excita el secundario).
  const feedX = secExcited ? SX : PX;
  const feed = `M 50 ${TOP} H ${feedX} V ${Y1}`;
  // Retorno: desde P2 (o S2 / borne libre en serie) hasta la base.
  const retX = secExcited || (series && bridge === "S1") ? SX : PX;
  let ret: string;
  if (series && bridge === "S2") {
    // vuelve por S1 pasando por fuera del secundario
    ret = `M ${SX} ${Y1} H 660 V ${BOT} H 50 V 228`;
  } else {
    ret = `M ${retX} ${Y2} V ${BOT} H 50 V 228`;
  }
  // Puente P2 → S1 / S2
  const bridgePath =
    bridge === "S2"
      ? `M ${PX} ${Y2} V 308 H ${SX} V ${Y2}`
      : bridge === "S1"
        ? `M ${PX} ${Y2} V 312 H 630 V ${Y1} H ${SX}`
        : "";

  // Puntas: [x1,y1,x2,y2]
  const freeTerm: [number, number] | null =
    test.kind !== "voltmeter" ? null : bridge === "S1" ? [SX, Y2] : [SX, Y1];
  const leads = ((): [number, number, number, number] => {
    switch (probe) {
      case "source":
        return [50, TOP + 6, 50, BOT - 6];
      case "primary":
        return [PX, Y1, PX, Y2];
      case "secondary":
        return [SX, Y1, SX, Y2];
      case "free": {
        const [fx, fy] = freeTerm ?? [SX, Y2];
        return [PX, Y1, fx, fy];
      }
    }
  })();

  const hit = (p: XProbe, x: number, y: number, w: number, h: number) => (
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx="8"
      fill={probe === p ? "rgba(247,198,0,0.18)" : "transparent"}
      stroke={probe === p ? "#d4a900" : "currentColor"}
      strokeOpacity={probe === p ? 1 : 0.4}
      strokeDasharray="5 3"
      strokeWidth="1.5"
      role="button"
      tabIndex={0}
      aria-label={`${labels.probes}: ${labels[p]}`}
      aria-pressed={probe === p}
      style={{ cursor: "pointer" }}
      onClick={() => onProbe(p)}
      onKeyDown={(e) => {
        if (e.key === " " || e.key === "Enter") {
          e.preventDefault();
          onProbe(p);
        }
      }}
    />
  );
  const terminal = (
    x: number,
    y: number,
    name: string,
    dot: boolean,
    side: 1 | -1,
  ) => (
    <g key={name}>
      <circle
        cx={x}
        cy={y}
        r="6"
        fill="#22c55e"
        stroke="#15803d"
        strokeWidth="2"
      />
      <text
        x={x + side * 14}
        y={y + 4}
        textAnchor={side === 1 ? "start" : "end"}
        fontSize="11"
        fontWeight={700}
        fill="currentColor"
        {...halo}
      >
        {name}
      </text>
      {showDots && dot && (
        <circle
          cx={x + side * 30}
          cy={y + (y === Y1 ? 14 : -14)}
          r="5"
          fill="#dc2626"
        />
      )}
    </g>
  );
  const lead = (x: number, y: number, color: string) => (
    <circle
      cx={x}
      cy={y}
      r="5"
      fill={color}
      stroke="#9ca3af"
      strokeWidth="1.5"
    />
  );

  return (
    <svg
      viewBox="-215 54 940 294"
      className="w-full text-neutral-800 [--diagram-bg:white] dark:text-neutral-200 dark:[--diagram-bg:#171717]"
      role="group"
      aria-label={labels.probes}
    >
      {/* conductores */}
      <path d={feed} {...wire} />
      <path d={ret} {...wire} />
      {bridgePath && <path d={bridgePath} {...wire} />}
      <path d={`M 50 162 V ${TOP}`} {...wire} />
      {/* voltímetro fijo en paralelo con la fuente */}
      <path d={`M 140 ${TOP} V 175 M 140 215 V ${BOT}`} {...wire} />
      <circle cx="140" cy={TOP} r="3.5" fill="currentColor" />
      <circle cx="140" cy={BOT} r="3.5" fill="currentColor" />

      <VariacBox label={labels.source} />
      {hit("source", 10, 154, 80, 100)}
      <BoardBreaker
        labels={labels}
        breakerOn={breakerOn}
        onBreaker={onBreaker}
      />

      <Meter
        cx={140}
        cy={195}
        letter={labels.voltmeter}
        value={fmt(res.Us, 1)}
        unit="V"
      />
      <Meter
        cx={285}
        cy={TOP}
        letter={labels.ammeter}
        value={fmt(res.I, 3)}
        unit="A"
      />

      {/* transformador: bobinados, núcleo y bornes */}
      <path d={coil(PX, 1)} {...wire} strokeWidth={2.5} />
      <path d={coil(SX, -1)} {...wire} strokeWidth={2.5} />
      <path
        d={`M ${PX + 38} ${Y1 - 6} V ${Y2 + 6} M ${SX - 38} ${Y1 - 6} V ${Y2 + 6}`}
        {...wire}
        strokeWidth={3}
      />
      <path d={`M ${PX} ${Y1} H ${PX} M ${SX} ${Y1} H ${SX}`} {...wire} />
      {terminal(PX, Y1, "P1", true, -1)}
      {test.kind === "voltmeter" && (
        <circle
          cx={PX}
          cy={bridge === "S2" ? 308 : 312}
          r="3.5"
          fill="currentColor"
        />
      )}
      {terminal(PX, Y2, "P2", false, -1)}
      {terminal(SX, Y1, "S1", false, 1)}
      {terminal(SX, Y2, "S2", true, 1)}
      {showDots && (
        <text
          x="540"
          y="318"
          textAnchor="middle"
          fontSize="10"
          fill="#dc2626"
          {...halo}
        >
          ● {labels.dots}
        </text>
      )}
      <text
        x={PX - 44}
        y="214"
        textAnchor="end"
        fontSize="12"
        fill="currentColor"
        {...halo}
      >
        {labels.primary}
      </text>
      <text
        x={SX + 44}
        y="214"
        textAnchor="start"
        fontSize="12"
        fill="currentColor"
        {...halo}
      >
        {labels.secondary}
      </text>
      {hit("primary", PX - 36, Y1 - 6, 76, Y2 - Y1 + 12)}
      {hit("secondary", SX - 40, Y1 - 6, 76, Y2 - Y1 + 12)}
      {freeTerm && (
        <g>
          {hit("free", freeTerm[0] - 16, freeTerm[1] - 16, 32, 32)}
          <text
            x={SX + 22}
            y={freeTerm[1] + (freeTerm[1] === Y1 ? -12 : 22)}
            fontSize="10"
            fill="currentColor"
            {...halo}
          >
            {labels.free}
          </text>
        </g>
      )}

      {lead(leads[0], leads[1], "#dc2626")}
      {lead(leads[2], leads[3], "#111")}
    </svg>
  );
}
