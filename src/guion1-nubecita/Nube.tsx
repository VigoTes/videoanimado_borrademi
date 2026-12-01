const BOLAS: [number, number, number][] = [[-72, 12, 46], [-28, -24, 60], [34, -20, 54], [80, 14, 42], [0, 20, 58]];

/** Nube redondita con contorno suave y sombra plana. */
export const Nube: React.FC<{ x: number; y: number; s?: number; sx?: number; sy?: number; color: string; sombra: string; tinta: string; op?: number }> = ({
  x, y, s = 1, sx = 1, sy = 1, color, sombra, tinta, op = 1,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s * sx} ${s * sy})`} opacity={op}>
    {BOLAS.map(([cx, cy, r], i) => <circle key={"t" + i} cx={cx} cy={cy} r={r + 5} fill={tinta} />)}
    {BOLAS.map(([cx, cy, r], i) => <circle key={"s" + i} cx={cx} cy={cy} r={r} fill={sombra} />)}
    {BOLAS.map(([cx, cy, r], i) => <circle key={"c" + i} cx={cx - 4} cy={cy - 9} r={r - 7} fill={color} />)}
  </g>
);
