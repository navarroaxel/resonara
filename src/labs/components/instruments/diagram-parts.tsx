"use client";

/**
 * Piezas comunes de los diagramas de montaje de los laboratorios: medidor
 * digital de tablero, Variac y tablero con ITM bipolar. Las coordenadas son
 * absolutas y comparten el mismo margen izquierdo en todos los diagramas
 * (tablero en x −120…−30, Variac en x 20…80, entrada del circuito en y 162…228).
 */

const wire = { stroke: "currentColor", strokeWidth: 2, fill: "none" } as const;

/** Instrumento de tablero con display digital (valor + unidad). */
export function Meter({
  cx,
  cy,
  letter,
  value,
  unit,
  labelBelow = false,
}: {
  cx: number;
  cy: number;
  letter: string;
  value: string;
  unit: string;
  /** Nombre del instrumento debajo en vez de arriba. */
  labelBelow?: boolean;
}) {
  const w = 74;
  const h = 40;
  return (
    <g>
      <rect
        x={cx - w / 2}
        y={cy - h / 2}
        width={w}
        height={h}
        rx="5"
        fill="#1f1f1f"
        stroke="#9ca3af"
        strokeWidth="1.5"
      />
      <rect
        x={cx - w / 2 + 5}
        y={cy - h / 2 + 5}
        width={w - 10}
        height={h - 10}
        rx="3"
        fill="#c9d4be"
      />
      <text
        x={cx}
        y={labelBelow ? cy + h / 2 + 14 : cy - h / 2 - 5}
        textAnchor="middle"
        fontSize="12"
        fontWeight={800}
        fill="currentColor"
        stroke="var(--diagram-bg, white)"
        strokeWidth="4"
        paintOrder="stroke"
      >
        {letter}
      </text>
      <text
        x={cx + w / 2 - 20}
        y={cy + 9}
        textAnchor="end"
        fontSize="16"
        fontWeight={700}
        fontFamily="ui-monospace, 'DejaVu Sans Mono', monospace"
        fill="#1c2417"
      >
        {value}
      </text>
      <text
        x={cx + w / 2 - 8}
        y={cy + 9}
        textAnchor="end"
        fontSize="10"
        fontWeight={700}
        fill="#1c2417"
      >
        {unit}
      </text>
    </g>
  );
}

/** Variac: autotransformador variable, alimentado desde el tablero. */
export function VariacBox({ label }: { label: string }) {
  return (
    <g>
      <rect
        x="20"
        y="162"
        width="60"
        height="66"
        rx="6"
        fill="var(--diagram-bg, white)"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path d="M 33 195 q 7 -14 14 0 t 14 0" {...wire} />
      <path
        d="M 34 214 L 66 176 m -9 1 l 9 -1 l -1 9"
        {...wire}
        strokeWidth={1.6}
      />
      <text
        x="50"
        y="246"
        textAnchor="middle"
        fontSize="11"
        fill="currentColor"
        opacity="0.7"
        stroke="var(--diagram-bg, white)"
        strokeWidth="4"
        paintOrder="stroke"
      >
        {label}
      </text>
    </g>
  );
}

/** Tablero con la térmica (ITM bipolar) antes del Variac; el clic va sobre la llave. */
export function BoardBreaker({
  labels,
  breakerOn,
  onBreaker,
}: {
  labels: Record<
    "board" | "breaker" | "mains" | "breakerOn" | "breakerOff",
    string
  >;
  breakerOn: boolean;
  onBreaker: () => void;
}) {
  return (
    <g>
      {/* tablero: la térmica (ITM bipolar) va antes del Variac */}
      <rect
        x="-120"
        y="136"
        width="90"
        height="112"
        rx="6"
        fill="var(--diagram-bg, white)"
        stroke="currentColor"
        strokeWidth="2"
      />
      <text
        x="-75"
        y="126"
        textAnchor="middle"
        fontSize="11"
        fontWeight={700}
        fill="currentColor"
        opacity="0.75"
      >
        {labels.board} · {labels.breaker}
      </text>
      {/* red: fase y neutro → bornes superiores; bornes inferiores → entrada del Variac */}
      <path
        d="M -150 165 H -84 M -150 148 H -66 V 165 M -84 227 V 266 H 5 V 225 H 20 M -66 227 V 256 H -10 V 185 H 20"
        {...wire}
      />
      <text
        x="-155"
        y="166"
        textAnchor="end"
        fontSize="11"
        fill="currentColor"
        opacity="0.7"
        stroke="var(--diagram-bg, white)"
        strokeWidth="4"
        paintOrder="stroke"
      >
        {labels.mains}
      </text>
      {/* ITM bipolar de tablero (ModuleIcon de edificio-ie1): un cuerpo, dos polos */}
      <rect
        x="-92.4"
        y="156"
        width="34.8"
        height="80"
        rx="2.5"
        fill="#f4f5f6"
        stroke="#7d8389"
        strokeWidth="0.8"
      />
      {[-84, -66].map((cx) =>
        [165, 227].map((cy) => (
          <circle
            key={`${cx}-${cy}`}
            cx={cx}
            cy={cy}
            r="3.4"
            fill="#7b8087"
            stroke="#4a4f55"
            strokeWidth="0.6"
          />
        )),
      )}
      <rect
        x="-91.8"
        y="174"
        width="33.6"
        height="5"
        fill={breakerOn ? "#c0392b" : "#9aa0a6"}
      />
      <text
        x="-75"
        y="189"
        textAnchor="middle"
        fontSize="7"
        fontWeight={600}
        fill="#2b2f33"
      >
        16A
      </text>
      {/* palanca: el clic va sobre la llave (U = conectada, ∩ = abierta) */}
      <g
        role="switch"
        aria-checked={breakerOn}
        aria-label={`${labels.breaker}: ${breakerOn ? labels.breakerOn : labels.breakerOff}`}
        tabIndex={0}
        style={{ cursor: "pointer" }}
        onClick={onBreaker}
        onKeyDown={(e) => {
          if (e.key === " " || e.key === "Enter") {
            e.preventDefault();
            onBreaker();
          }
        }}
      >
        <rect
          x="-94"
          y="196"
          width="38"
          height="30"
          rx="4"
          fill="transparent"
        />
        <rect x="-89.5" y="200" width="11" height="20" rx="2" fill="#17181a" />
        <rect x="-71.5" y="200" width="11" height="20" rx="2" fill="#17181a" />
        <rect
          x="-89.5"
          y={breakerOn ? 213 : 200}
          width="29"
          height="7"
          rx="1.5"
          fill="#17181a"
          style={{ transition: "y .15s ease-out" }}
        />
      </g>
    </g>
  );
}

/**
 * ITM multipolar de tablero (mismo dibujo que el bipolar): `poles` polos en un
 * cuerpo, bornes arriba y abajo y una palanca común. El clic va sobre la llave.
 * Devuelve las x de los polos con `itmPoleX`.
 */
export const itmPoleX = (x0: number, i: number) => x0 + 8.7 + 17.4 * i;

export function ItmModule({
  x0,
  y0,
  poles,
  rating,
  on,
  onToggle,
  ariaLabel,
}: {
  x0: number;
  y0: number;
  poles: number;
  rating: string;
  on: boolean;
  onToggle: () => void;
  ariaLabel: string;
}) {
  const w = 17.4 * poles;
  const cxs = Array.from({ length: poles }, (_, i) => itmPoleX(x0, i));
  return (
    <g>
      <rect
        x={x0}
        y={y0}
        width={w}
        height="80"
        rx="2.5"
        fill="#f4f5f6"
        stroke="#7d8389"
        strokeWidth="0.8"
      />
      {cxs.map((cx) =>
        [y0 + 9, y0 + 71].map((cy) => (
          <circle
            key={`${cx}-${cy}`}
            cx={cx}
            cy={cy}
            r="3.4"
            fill="#7b8087"
            stroke="#4a4f55"
            strokeWidth="0.6"
          />
        )),
      )}
      <rect
        x={x0 + 0.6}
        y={y0 + 18}
        width={w - 1.2}
        height="5"
        fill={on ? "#c0392b" : "#9aa0a6"}
      />
      <text
        x={x0 + w / 2}
        y={y0 + 33}
        textAnchor="middle"
        fontSize="7"
        fontWeight={600}
        fill="#2b2f33"
      >
        {rating}
      </text>
      <g
        role="switch"
        aria-checked={on}
        aria-label={ariaLabel}
        tabIndex={0}
        style={{ cursor: "pointer" }}
        onClick={onToggle}
        onKeyDown={(e) => {
          if (e.key === " " || e.key === "Enter") {
            e.preventDefault();
            onToggle();
          }
        }}
      >
        <rect
          x={x0 - 1.6}
          y={y0 + 40}
          width={w + 3.2}
          height="30"
          rx="4"
          fill="transparent"
        />
        {cxs.map((cx) => (
          <rect
            key={cx}
            x={cx - 5.5}
            y={y0 + 44}
            width="11"
            height="20"
            rx="2"
            fill="#17181a"
          />
        ))}
        <rect
          x={cxs[0] - 5.5}
          y={on ? y0 + 57 : y0 + 44}
          width={cxs[poles - 1] - cxs[0] + 11}
          height="7"
          rx="1.5"
          fill="#17181a"
          style={{ transition: "y .15s ease-out" }}
        />
      </g>
    </g>
  );
}
