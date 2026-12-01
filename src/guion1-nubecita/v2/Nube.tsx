import { nubePath } from "../../comun/rudo";

/** Nube v2: un solo contorno irregular con relleno plano. */
export const Nube: React.FC<{ x: number; y: number; s?: number; sx?: number; sy?: number; color: string; tinta: string; semilla?: number; op?: number; sw?: number }> = ({
  x, y, s = 1, sx = 1, sy = 1, color, tinta, semilla = 1, op = 1, sw = 6,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s * sx} ${s * sy})`} opacity={op}>
    <path d={nubePath(0, 0, 120, 62, semilla)} fill={color} stroke={tinta} strokeWidth={sw / s} strokeLinejoin="round" />
  </g>
);
