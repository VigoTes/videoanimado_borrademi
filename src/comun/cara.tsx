import { useId } from "react";
import type { P2 } from "./anim";

export type TipoBoca = "sonrisa" | "omega" | "triste" | "o";

/** Ojo grande ovalado con 2 brillos (grande arriba-der, chico abajo-izq). */
export const Ojo: React.FC<{ x: number; y: number; rx?: number; ry?: number; abierto?: number; tinta: string }> = ({
  x, y, rx = 12, ry = 16, abierto = 1, tinta,
}) =>
  abierto < 0.5 ? (
    <path d={`M${x - rx} ${y} Q${x} ${y + rx * 0.8} ${x + rx} ${y}`} fill="none" stroke={tinta} strokeWidth={5} strokeLinecap="round" />
  ) : (
    <g>
      <ellipse cx={x} cy={y} rx={rx} ry={ry * abierto} fill="#2B2230" />
      <circle cx={x + rx * 0.32} cy={y - ry * 0.38} r={rx * 0.42} fill="#fff" />
      <circle cx={x - rx * 0.38} cy={y + ry * 0.4} r={rx * 0.2} fill="#fff" />
    </g>
  );

export const Boca: React.FC<{ x: number; y: number; tipo: TipoBoca; ancho?: number; tinta: string }> = ({ x, y, tipo, ancho = 12, tinta }) => {
  const w = ancho;
  if (tipo === "o")
    return <ellipse cx={x} cy={y + 5} rx={w * 0.6} ry={w * 0.8} fill="#8A3F57" stroke={tinta} strokeWidth={4} />;
  const d =
    tipo === "sonrisa" ? `M${x - w} ${y} Q${x} ${y + w} ${x + w} ${y}`
    : tipo === "omega" ? `M${x - w} ${y} Q${x - w / 2} ${y + w} ${x} ${y} Q${x + w / 2} ${y + w} ${x + w} ${y}`
    : `M${x - w} ${y + w * 0.5} Q${x} ${y - w * 0.4} ${x + w} ${y + w * 0.5}`;
  return <path d={d} fill="none" stroke={tinta} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />;
};

export const Mejilla: React.FC<{ x: number; y: number; op?: number }> = ({ x, y, op = 0.6 }) => (
  <ellipse cx={x} cy={y} rx={17} ry={9} fill="#FF9EB5" opacity={op} />
);

/** Bracito/patita: trazo grueso con contorno. */
export const Extremidad: React.FC<{ de: P2; a: P2; ancho?: number; color: string; tinta: string }> = ({ de, a, ancho = 24, color, tinta }) => (
  <g strokeLinecap="round">
    <line x1={de[0]} y1={de[1]} x2={a[0]} y2={a[1]} stroke={tinta} strokeWidth={ancho + 10} />
    <line x1={de[0]} y1={de[1]} x2={a[0]} y2={a[1]} stroke={color} strokeWidth={ancho} />
  </g>
);

/** Elipse con sombra plana (un tono más oscuro abajo-der) y contorno suave. */
export const Bola: React.FC<{ cx: number; cy: number; rx: number; ry: number; color: string; sombra: string; tinta: string; sw?: number }> = ({
  cx, cy, rx, ry, color, sombra, tinta, sw = 5,
}) => {
  const id = "b" + useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <g>
      <clipPath id={id}><ellipse cx={cx} cy={cy} rx={rx} ry={ry} /></clipPath>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={sombra} />
      <ellipse clipPath={`url(#${id})`} cx={cx - rx * 0.1} cy={cy - ry * 0.14} rx={rx} ry={ry} fill={color} />
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={tinta} strokeWidth={sw} />
    </g>
  );
};
