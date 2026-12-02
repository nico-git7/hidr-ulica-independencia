import { cx } from "@/lib/cx";

/**
 * Los tres arcos de la C de Crisani: una C armada con tres piezas,
 * una por cada socio (Cristian, Said y Nico).
 * Ángulos en grados, medidos desde el eje X en sentido horario (convención SVG).
 */
const R = 38;
const PIECES = [
  { from: 236, to: 300, color: "var(--color-arc-violet)", label: "Cristian" },
  { from: 148, to: 212, color: "var(--color-arc-blue)", label: "Said" },
  { from: 60, to: 124, color: "var(--color-sky)", label: "Nico" },
] as const;

const point = (deg: number) => {
  const rad = (deg * Math.PI) / 180;
  return `${(50 + R * Math.cos(rad)).toFixed(2)} ${(50 + R * Math.sin(rad)).toFixed(2)}`;
};

type Props = {
  className?: string;
  /** Si se indica, las otras dos piezas se atenúan para resaltar una. */
  only?: 0 | 1 | 2;
  title?: string;
};

export function Arcs({ className, only, title }: Props) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={cx("shrink-0", className)}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {PIECES.map((p, i) => (
        <path
          key={p.label}
          d={`M ${point(p.from)} A ${R} ${R} 0 0 1 ${point(p.to)}`}
          fill="none"
          stroke={p.color}
          strokeWidth={12}
          strokeLinecap="round"
          opacity={only === undefined || only === i ? 1 : 0.2}
        />
      ))}
    </svg>
  );
}

export const arcColors = PIECES.map((p) => p.color);
