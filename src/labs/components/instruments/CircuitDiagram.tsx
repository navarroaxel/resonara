"use client";

import { fmt } from "@/labs/lib/format";
import { BoardBreaker, Meter, VariacBox } from "./diagram-parts";
import type { Probe } from "@/labs/lib/resonancia-sim";
import type { RLCResult } from "@/labs/lib/types";

const TOP = 90;
const BOT = 332;

/** Elementos sobre los que se pueden apoyar las puntas: [x1, x2] del tramo. */
const SPAN: Record<Probe, [number, number]> = {
  source: [50, 50],
  R: [340, 440],
  coil: [480, 580],
  C: [720, 720],
};

/**
 * Esquema del montaje de la Parte A: Variac, vatímetro (W), amperímetro (A)
 * y voltímetro (V) fijos, reóstato, bobina y banco de capacitores. Las puntas
 * del multímetro se apoyan haciendo clic en un elemento.
 */
export function CircuitDiagram({
  res,
  U,
  on,
  probe,
  onProbe,
  onToggle,
  breakerOn,
  onBreaker,
  labels,
}: {
  res: RLCResult;
  U: number;
  on: boolean[];
  probe: Probe;
  onProbe: (p: Probe) => void;
  onToggle: (i: number) => void;
  breakerOn: boolean;
  onBreaker: () => void;
  labels: Record<
    | "source"
    | "R"
    | "coil"
    | "C"
    | "bank"
    | "probes"
    | "wattVoltage"
    | "voltmeter"
    | "wattmeter"
    | "ammeter"
    | "breaker"
    | "board"
    | "mains"
    | "breakerOn"
    | "breakerOff",
    string
  >;
}) {
  const wire = {
    stroke: "currentColor",
    strokeWidth: 2,
    fill: "none",
  } as const;
  const hit = (p: Probe, x: number, y: number, w: number, h: number) => (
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

  // zigzag del reóstato y espiras de la bobina
  const zig = (() => {
    const [x1, x2] = SPAN.R;
    const n = 6;
    const seg = (x2 - x1 - 20) / n;
    let d = `M ${x1} ${TOP} l 10 0`;
    for (let i = 0; i < n; i++)
      d += ` l ${seg / 2} ${i % 2 ? 12 : -12} l ${seg / 2} ${i % 2 ? -12 : 12}`;
    return d + ` L ${x2} ${TOP}`;
  })();
  const coilPath = (() => {
    const [x1] = SPAN.coil;
    let d = `M ${x1} ${TOP} l 8 0`;
    for (let i = 0; i < 4; i++) d += ` a 12 12 0 0 1 21 0`;
    return d + ` L ${SPAN.coil[1]} ${TOP}`;
  })();

  const ends = (p: Probe): [number, number, number, number] => {
    if (p === "source") return [50, TOP + 6, 50, BOT - 6];
    if (p === "C") return [684, 146, 752, 146];
    const [a, b] = SPAN[p];
    return [a, TOP - 4, b, TOP - 4];
  };
  const [lx1, ly1, lx2, ly2] = ends(probe);

  return (
    <svg
      viewBox="-215 54 1025 294"
      className="w-full text-neutral-800 [--diagram-bg:white] dark:text-neutral-200 dark:[--diagram-bg:#171717]"
      role="group"
      aria-label={labels.probes}
    >
      {/* conductores */}
      <path
        d={`M 50 ${TOP} H ${SPAN.R[0]} M ${SPAN.R[1]} ${TOP} H ${SPAN.coil[0]} M ${SPAN.coil[1]} ${TOP} H 752 V 146`}
        {...wire}
      />
      {/* cursor del reóstato */}
      <path
        d={`M ${SPAN.R[0] + 25} ${TOP + 26} L ${SPAN.R[1] - 25} ${TOP - 26} m -9 1 l 9 -1 l -1 9`}
        {...wire}
        strokeWidth={1.6}
      />
      <path d={`M 684 146 V 120 H 628 V ${BOT} H 50 V 228`} {...wire} />
      <path d={`M 50 162 V ${TOP}`} {...wire} />
      {/* voltímetro fijo en paralelo con la fuente */}
      <path d={`M 140 ${TOP} V 175 M 140 215 V ${BOT}`} {...wire} />
      <circle cx="140" cy={TOP} r="3.5" fill="currentColor" />
      <circle cx="140" cy={BOT} r="3.5" fill="currentColor" />
      {/* bobina de tensión del vatímetro */}
      <path
        d={`M 195 ${TOP + 20} V ${BOT}`}
        {...wire}
        strokeDasharray="5 4"
        opacity="0.7"
      />
      <circle cx="195" cy={BOT} r="3.5" fill="currentColor" />
      <text
        x="201"
        y="230"
        fontSize="10"
        fill="currentColor"
        opacity="0.7"
        stroke="var(--diagram-bg, white)"
        strokeWidth="4"
        paintOrder="stroke"
      >
        {labels.wattVoltage}
      </text>

      <VariacBox label={labels.source} />
      {hit("source", 10, 154, 80, 100)}

      <BoardBreaker
        labels={labels}
        breakerOn={breakerOn}
        onBreaker={onBreaker}
      />

      {/* instrumentos fijos */}
      <Meter
        cx={140}
        cy={195}
        letter={labels.voltmeter}
        value={fmt(U, 1)}
        unit="V"
      />
      <Meter
        cx={195}
        cy={TOP}
        letter={labels.wattmeter}
        value={fmt(res.P, 1)}
        unit="W"
      />
      <Meter
        cx={285}
        cy={TOP}
        letter={labels.ammeter}
        value={fmt(res.I, 3)}
        unit="A"
      />

      {/* reóstato */}
      <path d={zig} {...wire} />
      <text
        x="390"
        y="130"
        textAnchor="middle"
        fontSize="12"
        fill="currentColor"
        stroke="var(--diagram-bg, white)"
        strokeWidth="4"
        paintOrder="stroke"
      >
        {labels.R}
      </text>
      {hit("R", 330, 56, 120, 60)}

      {/* bobina */}
      <path d={coilPath} {...wire} />
      <text
        x="530"
        y="130"
        textAnchor="middle"
        fontSize="12"
        fill="currentColor"
        stroke="var(--diagram-bg, white)"
        strokeWidth="4"
        paintOrder="stroke"
      >
        {labels.coil}
      </text>
      {hit("coil", 470, 56, 120, 60)}

      {/* banco de capacitores 4×2 */}
      <rect
        x="648"
        y="146"
        width="140"
        height="150"
        rx="8"
        fill="var(--diagram-bg, white)"
        stroke="currentColor"
        strokeWidth="2"
      />
      <rect
        x="644"
        y="138"
        width="152"
        height="186"
        rx="10"
        fill={probe === "C" ? "rgba(247,198,0,0.18)" : "transparent"}
        stroke={probe === "C" ? "#d4a900" : "currentColor"}
        strokeOpacity={probe === "C" ? 1 : 0.4}
        strokeDasharray="5 3"
        strokeWidth="1.5"
        role="button"
        tabIndex={0}
        aria-label={`${labels.probes}: ${labels.C}`}
        aria-pressed={probe === "C"}
        style={{ cursor: "pointer" }}
        onClick={() => onProbe("C")}
        onKeyDown={(e) => {
          if (e.key === " " || e.key === "Enter") {
            e.preventDefault();
            onProbe("C");
          }
        }}
      />
      <text
        x="720"
        y="162"
        textAnchor="middle"
        fontSize="11"
        fill="currentColor"
        stroke="var(--diagram-bg, white)"
        strokeWidth="4"
        paintOrder="stroke"
      >
        4×2
      </text>
      {[684, 752].map((x) => (
        <g key={x}>
          <circle
            cx={x}
            cy="146"
            r="7"
            fill="#22c55e"
            stroke="#15803d"
            strokeWidth="2"
          />
          <circle cx={x} cy="146" r="2.5" fill="#14532d" />
        </g>
      ))}
      {on.map((closed, i) => {
        const col = i % 2;
        const row = Math.floor(i / 2);
        const x = 672 + col * 60;
        const y = 172 + row * 28;
        return (
          <g
            key={i}
            role="switch"
            aria-checked={closed}
            aria-label={`C${i + 1}`}
            tabIndex={0}
            style={{ cursor: "pointer" }}
            onClick={() => onToggle(i)}
            onKeyDown={(e) => {
              if (e.key === " " || e.key === "Enter") {
                e.preventDefault();
                onToggle(i);
              }
            }}
          >
            <rect
              x={x}
              y={y}
              width="28"
              height="24"
              rx="3"
              fill="#1f2937"
              stroke="#9ca3af"
              strokeWidth="1"
            />
            <line
              x1={x + 14}
              y1={y + 12}
              x2={x + 14}
              y2={closed ? y + 4 : y + 20}
              stroke="#d1d5db"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <circle
              cx={x + 14}
              cy={closed ? y + 4 : y + 20}
              r="3.5"
              fill={closed ? "#22c55e" : "#9ca3af"}
            />
            <text
              x={x + 32}
              y={y + 16}
              fontSize="10"
              fill="currentColor"
              stroke="var(--diagram-bg, white)"
              strokeWidth="3"
              paintOrder="stroke"
            >
              C{i + 1}
            </text>
          </g>
        );
      })}
      <text
        x="720"
        y="314"
        textAnchor="middle"
        fontSize="12"
        fill="currentColor"
        stroke="var(--diagram-bg, white)"
        strokeWidth="4"
        paintOrder="stroke"
      >
        {labels.C}
      </text>

      {/* puntas del multímetro */}
      {lead(lx1, ly1, "#dc2626")}
      {lead(lx2, ly2, "#111")}
    </svg>
  );
}
