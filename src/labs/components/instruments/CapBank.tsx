"use client";

import { BANK_CAP_UF, BANK_SIZE } from "@/labs/lib/resonancia-sim";
import { fmt } from "@/labs/lib/format";

/**
 * Banco de capacitores de 4×2 llaves (panel de acrílico, bornes verdes).
 * Cada llave conecta un capacitor en paralelo. La palanca arriba = conectado.
 */
export function CapBank({
  on,
  onToggle,
  labels,
}: {
  on: boolean[];
  onToggle: (i: number) => void;
  labels: { title: string; switchOn: string; switchOff: string };
}) {
  const colX = [86, 214];
  const rowY = (r: number) => 76 + r * 60;

  return (
    <svg
      viewBox="0 0 300 340"
      className="mx-auto w-full max-w-sm"
      role="group"
      aria-label={labels.title}
    >
      {/* panel de acrílico */}
      <rect
        x="8"
        y="8"
        width="284"
        height="324"
        rx="14"
        fill="currentColor"
        fillOpacity="0.06"
        stroke="currentColor"
        strokeOpacity="0.45"
        strokeWidth="2"
      />
      {/* bornes de entrada */}
      {[110, 190].map((x) => (
        <g key={x}>
          <circle
            cx={x}
            cy="30"
            r="9"
            fill="#22c55e"
            stroke="#15803d"
            strokeWidth="2"
          />
          <circle cx={x} cy="30" r="3.5" fill="#14532d" />
        </g>
      ))}
      <text
        x="150"
        y="54"
        textAnchor="middle"
        fontSize="11"
        fill="currentColor"
        opacity="0.7"
      >
        {labels.title}
      </text>

      {Array.from({ length: BANK_SIZE }, (_, i) => {
        const r = Math.floor(i / 2);
        const c = i % 2;
        const cx = colX[c];
        const cy = rowY(r) + 22;
        const closed = on[i];
        const leverY = closed ? cy - 13 : cy + 13;
        return (
          <g
            key={i}
            role="switch"
            aria-checked={closed}
            aria-label={`C${i + 1} ${closed ? labels.switchOn : labels.switchOff}`}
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
            {/* zona clickeable amplia */}
            <rect
              x={cx - 62}
              y={cy - 32}
              width="124"
              height="64"
              rx="8"
              fill="transparent"
            />
            {/* placa negra de la llave */}
            <rect
              x={cx - 44}
              y={cy - 14}
              width="52"
              height="28"
              rx="4"
              fill="#1f2937"
              stroke="#9ca3af"
              strokeWidth="1"
            />
            {/* base y palanca (tecla basculante) */}
            <circle
              cx={cx - 18}
              cy={cy}
              r="9"
              fill="#9ca3af"
              stroke="#4b5563"
              strokeWidth="1.5"
            />
            <line
              x1={cx - 18}
              y1={cy}
              x2={cx - 18}
              y2={leverY}
              stroke="#d1d5db"
              strokeWidth="6"
              strokeLinecap="round"
              style={{ transition: "all .15s ease-out" }}
            />
            <circle
              cx={cx - 18}
              cy={leverY}
              r="6"
              fill={closed ? "#22c55e" : "#9ca3af"}
              stroke="#4b5563"
              strokeWidth="1.5"
              style={{ transition: "all .15s ease-out" }}
            />
            {/* capacitor y rótulo */}
            <g
              stroke="currentColor"
              strokeWidth="2"
              opacity={closed ? 1 : 0.45}
            >
              <line x1={cx + 24} y1={cy - 10} x2={cx + 24} y2={cy + 10} />
              <line x1={cx + 32} y1={cy - 10} x2={cx + 32} y2={cy + 10} />
              <line x1={cx + 14} y1={cy} x2={cx + 24} y2={cy} />
              <line x1={cx + 32} y1={cy} x2={cx + 42} y2={cy} />
            </g>
            <text
              x={cx + 28}
              y={cy + 32}
              textAnchor="middle"
              fontSize="10"
              fill="currentColor"
              opacity={closed ? 0.9 : 0.5}
            >
              C{i + 1} ≈ {fmt(BANK_CAP_UF, 1)} µF
            </text>
          </g>
        );
      })}
    </svg>
  );
}
