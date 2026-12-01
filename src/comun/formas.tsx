/** Destello de 4 puntas. */
export const Destello: React.FC<{ x: number; y: number; r: number; color?: string; rot?: number; op?: number }> = ({
  x, y, r, color = "#fff", rot = 0, op = 1,
}) => (
  <path
    transform={`translate(${x} ${y}) rotate(${rot}) scale(${r})`}
    d="M0 -1 Q0.14 -0.14 1 0 Q0.14 0.14 0 1 Q-0.14 0.14 -1 0 Q-0.14 -0.14 0 -1Z"
    fill={color}
    opacity={op}
  />
);

/** Corazón centrado en (x,y). */
export const Corazon: React.FC<{ x: number; y: number; r: number; color: string; tinta?: string; rot?: number; op?: number }> = ({
  x, y, r, color, tinta, rot = 0, op = 1,
}) => (
  <path
    transform={`translate(${x} ${y}) rotate(${rot}) scale(${r})`}
    d="M0 0.35 C-1 -0.25 -0.5 -1 0 -0.5 C0.5 -1 1 -0.25 0 0.35Z"
    fill={color}
    stroke={tinta}
    strokeWidth={tinta ? 4 / r : 0}
    strokeLinejoin="round"
    opacity={op}
  />
);
