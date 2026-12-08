"use client";

import {
  DMM_FUNCTIONS,
  dmmText,
  type DmmFunction,
  type DmmReading,
} from "@/labs/lib/resonancia-sim";

const KNOB = { cx: 100, cy: 262, r: 40 };
const POS_ANGLE: Record<DmmFunction, number> = {
  off: -125,
  V: -75,
  ohm: -25,
  C: 25,
  A: 75,
  Hz: 125,
};
const POS_LABEL: Record<DmmFunction, string> = {
  off: "OFF",
  V: "V~",
  ohm: "Ω",
  C: "⊣⊢",
  A: "A~",
  Hz: "Hz",
};

/**
 * Multímetro digital portátil (cuerpo amarillo con funda). La perilla se
 * gira haciendo clic en la posición (o con el teclado).
 */
export function FlukeMultimeter({
  fn,
  onFn,
  reading,
  labels,
}: {
  fn: DmmFunction;
  onFn: (f: DmmFunction) => void;
  reading: DmmReading;
  labels: { title: string; knob: string };
}) {
  const text = dmmText(reading);
  const point = (deg: number, r: number): [number, number] => {
    const a = (deg * Math.PI) / 180;
    return [KNOB.cx + r * Math.sin(a), KNOB.cy - r * Math.cos(a)];
  };
  return (
    <svg
      viewBox="0 0 200 410"
      className="mx-auto w-full max-w-[220px]"
      role="group"
      aria-label={labels.title}
    >
      {/* funda y cuerpo */}
      <rect
        x="6"
        y="4"
        width="188"
        height="400"
        rx="22"
        fill="#f7c600"
        stroke="#9a7a00"
        strokeWidth="2"
      />
      <rect x="18" y="16" width="164" height="376" rx="14" fill="#2b2b2b" />
      <text
        x="100"
        y="40"
        textAnchor="middle"
        fontSize="16"
        fontWeight={900}
        fill="#f7c600"
        letterSpacing="3"
      >
        FLUKE
      </text>

      {/* display */}
      <rect
        x="30"
        y="52"
        width="140"
        height="74"
        rx="6"
        fill="#c9d4be"
        stroke="#111"
        strokeWidth="2"
      />
      {fn !== "off" && (
        <>
          <text x="38" y="72" fontSize="11" fontWeight={700} fill="#1c2417">
            {reading.ac ? "AC" : ""}
          </text>
          <text
            x="132"
            y="112"
            textAnchor="end"
            fontSize={Math.min(34, 92 / (0.62 * Math.max(text.length, 1)))}
            fontFamily="ui-monospace, 'DejaVu Sans Mono', monospace"
            fontWeight={700}
            fill="#1c2417"
          >
            {text}
          </text>
          <text
            x="162"
            y="112"
            textAnchor="end"
            fontSize="16"
            fontWeight={700}
            fill="#1c2417"
          >
            {reading.unit}
          </text>
          {/* barra analógica decorativa */}
          <rect
            x="38"
            y="118"
            width="124"
            height="3"
            fill="#1c2417"
            opacity="0.35"
          />
        </>
      )}

      {/* teclas (decorativas) */}
      {["HOLD", "MIN MAX", "RANGE", "REL"].map((s, i) => (
        <g key={s}>
          <rect
            x={30 + i * 36}
            y="140"
            width="32"
            height="20"
            rx="4"
            fill="#4b5563"
          />
          <text
            x={46 + i * 36}
            y="153"
            textAnchor="middle"
            fontSize="6.5"
            fill="#e5e7eb"
          >
            {s}
          </text>
        </g>
      ))}

      {/* perilla */}
      <circle cx={KNOB.cx} cy={KNOB.cy} r={KNOB.r + 10} fill="#1a1a1a" />
      {DMM_FUNCTIONS.map((f) => {
        const [x, y] = point(POS_ANGLE[f], KNOB.r + 24);
        const sel = f === fn;
        return (
          <g
            key={f}
            role="button"
            tabIndex={0}
            aria-label={`${labels.knob}: ${POS_LABEL[f]}`}
            aria-pressed={sel}
            style={{ cursor: "pointer" }}
            onClick={() => onFn(f)}
            onKeyDown={(e) => {
              if (e.key === " " || e.key === "Enter") {
                e.preventDefault();
                onFn(f);
              }
            }}
          >
            <circle cx={x} cy={y} r="13" fill="transparent" />
            <text
              x={x}
              y={y + 4}
              textAnchor="middle"
              fontSize={f === "off" ? 9 : 12}
              fontWeight={sel ? 800 : 500}
              fill={sel ? "#f7c600" : "#d4d4d4"}
            >
              {POS_LABEL[f]}
            </text>
          </g>
        );
      })}
      <circle
        cx={KNOB.cx}
        cy={KNOB.cy}
        r={KNOB.r}
        fill="#3a3a3a"
        stroke="#777"
        strokeWidth="2"
      />
      <g
        style={{
          transform: `rotate(${POS_ANGLE[fn]}deg)`,
          transformOrigin: `${KNOB.cx}px ${KNOB.cy}px`,
          transition: "transform 0.25s ease-out",
        }}
      >
        <line
          x1={KNOB.cx}
          y1={KNOB.cy - 6}
          x2={KNOB.cx}
          y2={KNOB.cy - KNOB.r + 4}
          stroke="#f7c600"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </g>
      <circle cx={KNOB.cx} cy={KNOB.cy} r="8" fill="#555" />

      {/* bornes */}
      {[
        { x: 52, t: "A", c: "#dc2626" },
        { x: 100, t: "VΩ", c: "#dc2626" },
        { x: 148, t: "COM", c: "#111" },
      ].map((j) => (
        <g key={j.t}>
          <circle
            cx={j.x}
            cy="366"
            r="10"
            fill="#111"
            stroke={j.c}
            strokeWidth="3"
          />
          <text x={j.x} y="388" textAnchor="middle" fontSize="9" fill="#e5e7eb">
            {j.t}
          </text>
        </g>
      ))}
    </svg>
  );
}
