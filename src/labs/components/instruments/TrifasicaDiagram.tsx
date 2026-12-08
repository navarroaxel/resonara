"use client";

import { fmt } from "@/labs/lib/format";
import {
  abs,
  type ReactiveKind,
  type StarResult,
} from "@/labs/lib/three-phase-engine";
import type { TriProbe } from "@/labs/lib/trifasica-sim";
import { ItmModule, Meter, itmPoleX } from "./diagram-parts";

const ROW = { R: 240, S: 320, T: 430, N: 510 } as const;
const X0 = -109.8; // cuerpo del ITM
const Y0 = 100;
const XL = 410; // nodos de entrada de la carga
const XR = 550; // nodos de salida de la carga
const XSTAR = 600; // punto neutro de la carga N'
const RES: [number, number] = [430, 530];

type Labels = Record<
  | "board"
  | "breaker"
  | "mains"
  | "breakerOn"
  | "breakerOff"
  | "probes"
  | "ammeter"
  | "wattmeter"
  | "coil"
  | "neutral"
  | "neutralOpen"
  | "neutralClosed"
  | "load"
  | TriProbe,
  string
>;

const halo = {
  stroke: "var(--diagram-bg, white)",
  strokeWidth: 4,
  paintOrder: "stroke",
} as const;

/** Posición de las puntas (roja, negra) según el punto apoyado. */
const LEADS: Record<TriProbe, [number, number, number, number]> = {
  UR: [XL, ROW.R, XR, ROW.R],
  US: [XL, ROW.S, XR, ROW.S],
  UT: [XL, ROW.T, XR, ROW.T],
  URS: [290, ROW.R, 290, ROW.S],
  UST: [330, ROW.S, 330, ROW.T],
  UTR: [370, ROW.T, 370, ROW.R],
  UN: [XSTAR, ROW.S, 425, ROW.N],
  reactive: [440, ROW.S + 36, 520, ROW.S + 36],
};

/**
 * Montaje del TP3: tablero con ITM tetrapolar, amperímetros por fase,
 * vatímetros W1/W2 (Aron, fase S común), carga en estrella con elemento
 * reactivo en S, y llave del neutro. Fluke: puntas apoyadas por clic.
 */
export function TrifasicaDiagram({
  res,
  probe,
  onProbe,
  breakerOn,
  onBreaker,
  neutral,
  onNeutral,
  reactive,
  reactiveLabel,
  labels,
}: {
  res: StarResult;
  probe: TriProbe;
  onProbe: (p: TriProbe) => void;
  breakerOn: boolean;
  onBreaker: () => void;
  neutral: boolean;
  onNeutral: () => void;
  reactive: ReactiveKind;
  reactiveLabel: string;
  labels: Labels;
}) {
  const wire = {
    stroke: "currentColor",
    strokeWidth: 2,
    fill: "none",
  } as const;
  const px = (i: number) => itmPoleX(X0, i);
  // polos de izquierda a derecha: N, T, S, R (así ningún cable se cruza al bajar)
  const pole = { N: px(0), T: px(1), S: px(2), R: px(3) };
  const feedY = { N: 98, T: 88, S: 78, R: 68 };
  const phases = ["R", "S", "T"] as const;
  const phaseColor = { R: "#dc2626", S: "#16a34a", T: "#2563eb", N: "#d97706" };

  const feeders = (["R", "S", "T", "N"] as const).map(
    (k) => `M ${pole[k]} ${Y0 + 9} V ${feedY[k]} H -200`,
  );
  const outputs = (["R", "S", "T", "N"] as const).map(
    (k) => `M ${pole[k]} ${Y0 + 71} V ${ROW[k]} H ${k === "N" ? 440 : 60 - 37}`,
  );

  const zig = (y: number) => {
    const [x1, x2] = RES;
    const n = 6;
    const seg = (x2 - x1 - 20) / n;
    let d = `M ${x1} ${y} l 10 0`;
    for (let i = 0; i < n; i++)
      d += ` l ${seg / 2} ${i % 2 ? 12 : -12} l ${seg / 2} ${i % 2 ? -12 : 12}`;
    return d + ` L ${x2} ${y}`;
  };

  const hit = (
    p: TriProbe,
    x: number,
    y: number,
    w: number,
    h: number,
    label?: string,
  ) => (
    <g key={`hit-${p}`}>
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
      {label && (
        <text
          x={x + w / 2}
          y={y - 4}
          textAnchor="middle"
          fontSize="10"
          fontWeight={600}
          fill="currentColor"
          {...halo}
        >
          {label.split("_")[0]}
          {label.includes("_") && (
            <tspan baselineShift="sub" fontSize="8">
              {label.split("_")[1]}
            </tspan>
          )}
        </text>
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
  const [lx1, ly1, lx2, ly2] = LEADS[probe];
  const dot = (x: number, y: number) => (
    <circle cx={x} cy={y} r="3.5" fill="currentColor" />
  );

  return (
    <svg
      viewBox="-250 40 910 515"
      className="w-full text-neutral-800 [--diagram-bg:white] dark:text-neutral-200 dark:[--diagram-bg:#171717]"
      role="group"
      aria-label={labels.probes}
    >
      {/* tablero */}
      <rect
        x="-126"
        y="58"
        width="102"
        height="144"
        rx="6"
        fill="var(--diagram-bg, white)"
        stroke="currentColor"
        strokeWidth="2"
      />
      <text
        x="-75"
        y="48"
        textAnchor="middle"
        fontSize="11"
        fontWeight={700}
        fill="currentColor"
        opacity="0.75"
      >
        {labels.board} · {labels.breaker}
      </text>
      <text x="-200" y="56" fontSize="11" fill="currentColor" opacity="0.7">
        {labels.mains}
      </text>
      {feeders.map((d, i) => (
        <path key={i} d={d} {...wire} />
      ))}
      {(["R", "S", "T", "N"] as const).map((k) => (
        <text
          key={k}
          x="-206"
          y={feedY[k] + 4}
          textAnchor="end"
          fontSize="12"
          fontWeight={700}
          fill={phaseColor[k]}
          {...halo}
        >
          {k === "N" ? "N" : k}
        </text>
      ))}
      <ItmModule
        x0={X0}
        y0={Y0}
        poles={4}
        rating="16A"
        on={breakerOn}
        onToggle={onBreaker}
        ariaLabel={`${labels.breaker}: ${breakerOn ? labels.breakerOn : labels.breakerOff}`}
      />

      {/* líneas de salida del ITM hacia la carga */}
      {outputs.map((d, i) => (
        <path key={i} d={d} {...wire} />
      ))}
      {/* conexión a los medidores y a la carga (entre medidores y nodos) */}
      {phases.map((k) => (
        <path key={k} d={`M 23 ${ROW[k]} H ${XL}`} {...wire} />
      ))}
      {/* carga: nodos de entrada/salida y resistencias */}
      {phases.map((k) => (
        <g key={k}>
          <path d={`M ${XR} ${ROW[k]} H ${XSTAR}`} {...wire} />
          <path d={zig(ROW[k])} {...wire} />
          {dot(XL, ROW[k])}
          {dot(XR, ROW[k])}
        </g>
      ))}
      <path d={`M ${XSTAR} ${ROW.R} V ${ROW.N}`} {...wire} />
      <path d={`M 520 ${ROW.N} H ${XSTAR}`} {...wire} />
      {dot(XSTAR, ROW.S)}
      {dot(XSTAR, ROW.T)}
      <text
        x={XSTAR + 12}
        y={ROW.S + 4}
        fontSize="12"
        fontWeight={700}
        fill="currentColor"
        {...halo}
      >
        N′
      </text>

      {/* neutro: llave */}
      {dot(440, ROW.N)}
      {dot(520, ROW.N)}
      <g
        role="switch"
        aria-checked={neutral}
        aria-label={`${labels.neutral}: ${neutral ? labels.neutralClosed : labels.neutralOpen}`}
        tabIndex={0}
        style={{ cursor: "pointer" }}
        onClick={onNeutral}
        onKeyDown={(e) => {
          if (e.key === " " || e.key === "Enter") {
            e.preventDefault();
            onNeutral();
          }
        }}
      >
        <rect
          x="430"
          y={ROW.N - 36}
          width="100"
          height="46"
          rx="6"
          fill="transparent"
        />
        <line
          x1="440"
          y1={ROW.N}
          x2={neutral ? 520 : 512}
          y2={neutral ? ROW.N : ROW.N - 26}
          stroke={phaseColor.N}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </g>
      <text
        x="480"
        y={ROW.N + 28}
        textAnchor="middle"
        fontSize="11"
        fill="currentColor"
        {...halo}
      >
        {labels.neutral} · {neutral ? labels.neutralClosed : labels.neutralOpen}
      </text>
      {hit("UN", XSTAR - 14, ROW.S - 16, 56, 32)}

      {/* instrumentos fijos: amperímetros por fase, W1 en R y W2 en T, amperímetro del neutro */}
      <Meter
        cx={60}
        cy={ROW.R}
        letter={`${labels.ammeter} R`}
        value={fmt(abs(res.I.R), 2)}
        unit="A"
      />
      <Meter
        cx={60}
        cy={ROW.S}
        letter={`${labels.ammeter} S`}
        value={fmt(abs(res.I.S), 2)}
        unit="A"
      />
      <Meter
        cx={60}
        cy={ROW.T}
        letter={`${labels.ammeter} T`}
        value={fmt(abs(res.I.T), 2)}
        unit="A"
      />
      <Meter
        cx={60}
        cy={ROW.N}
        letter={`${labels.ammeter} N`}
        value={fmt(abs(res.IN), 2)}
        unit="A"
      />
      <Meter
        cx={170}
        cy={ROW.R}
        letter={`${labels.wattmeter} W₁`}
        value={fmt(res.W1, 0)}
        unit="W"
      />
      <Meter
        cx={170}
        cy={ROW.T}
        letter={`${labels.wattmeter} W₂`}
        value={fmt(res.W2, 0)}
        labelBelow
        unit="W"
      />
      {/* bobinas de tensión del Aron: salen de cada vatímetro hacia la fase S */}
      <path
        d={`M 160 ${ROW.R + 20} V ${ROW.S}`}
        {...wire}
        strokeDasharray="5 4"
        opacity="0.7"
      />
      <path
        d={`M 180 ${ROW.T - 20} V ${ROW.S}`}
        {...wire}
        strokeDasharray="5 4"
        opacity="0.7"
      />
      {dot(160, ROW.S)}
      {dot(180, ROW.S)}
      <text
        x="192"
        y={ROW.S + 40}
        fontSize="9"
        fill="currentColor"
        opacity="0.7"
        {...halo}
      >
        {labels.coil}
      </text>

      {/* rama reactiva en paralelo con la resistencia de S */}
      {reactive !== "none" && (
        <g>
          <path
            d={`M ${XL} ${ROW.S} V ${ROW.S + 36} H 450 M 510 ${ROW.S + 36} H ${XR} V ${ROW.S}`}
            {...wire}
          />
          {reactive === "capacitor" ? (
            <path
              d={`M 472 ${ROW.S + 22} v 28 M 488 ${ROW.S + 22} v 28`}
              {...wire}
              strokeWidth={3}
            />
          ) : (
            <path
              d={`M 450 ${ROW.S + 36} a 7.5 7.5 0 0 1 15 0 a 7.5 7.5 0 0 1 15 0 a 7.5 7.5 0 0 1 15 0 a 7.5 7.5 0 0 1 15 0`}
              {...wire}
            />
          )}
          {reactive === "capacitor" && (
            <path
              d={`M 450 ${ROW.S + 36} H 472 M 488 ${ROW.S + 36} H 510`}
              {...wire}
            />
          )}
          <text
            x="480"
            y={ROW.S + 62}
            textAnchor="middle"
            fontSize="11"
            fill="currentColor"
            {...halo}
          >
            {reactiveLabel}
          </text>
          {hit("reactive", 436, ROW.S + 24, 90, 26)}
        </g>
      )}

      {/* elementos de la carga y tensiones de línea (apoyar puntas) */}
      {phases.map((k) => (
        <g key={`ld-${k}`}>
          {hit(`U${k}` as TriProbe, XL + 10, ROW[k] - 24, 120, 48)}
          <text
            x="470"
            y={ROW[k] - 30}
            textAnchor="middle"
            fontSize="11"
            fontWeight={700}
            fill={phaseColor[k]}
            {...halo}
          >
            {labels.load} {k}
          </text>
        </g>
      ))}
      {hit("URS", 276, ROW.R - 14, 28, ROW.S - ROW.R + 28, "U_RS")}
      {hit("UST", 316, ROW.S - 14, 28, ROW.T - ROW.S + 28, "U_ST")}
      {hit("UTR", 356, ROW.R - 14, 28, ROW.T - ROW.R + 28, "U_TR")}

      {lead(lx1, ly1, "#dc2626")}
      {lead(lx2, ly2, "#111")}
    </svg>
  );
}
