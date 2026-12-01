import { parpadeo, respirar, type P2 } from "../../comun/anim";
import { abierta, blob, Mancha, OjoSalton } from "../../comun/rudo";
import { TINTA as T } from "./colores";

const C = "#A9D4EE", IN = "#F4A6BE";

export type BocaRuda = "linea" | "abierta" | "o" | "triste";

const Boca: React.FC<{ tipo: BocaRuda }> = ({ tipo }) => {
  if (tipo === "o") return <Mancha d={blob(4, -112, 13, 16, 91, 0.12, 7)} fill="#5A1F33" tinta={T} sw={5} />;
  if (tipo === "abierta") return <Mancha d="M-18 -120 Q4 -122 24 -124 Q14 -94 -6 -98 Q-16 -104 -18 -120Z" fill="#5A1F33" tinta={T} sw={5} />;
  const d = tipo === "triste" ? abierta([[-14, -108], [2, -116], [18, -110]]) : abierta([[-16, -118], [0, -110], [20, -117]]);
  return <path d={d} fill="none" stroke={T} strokeWidth={5} strokeLinecap="round" />;
};

/** Copito v2 (rudimentario). Origen en los pies. orejas: 0 caídas → 1 paradas. */
export const Copito: React.FC<{
  f: number; x: number; y: number; s?: number; sx?: number; sy?: number;
  orejas: number; boca: BocaRuda; sat?: number; brazoDer?: P2; mira?: P2;
}> = ({ f, x, y, s = 1, sx = 1, sy = 1, orejas, boca, sat = 1, brazoDer = [62, -40], mira = [0.3, 0.2] }) => {
  const resp = respirar(f);
  const ojos = parpadeo(f, 3);
  const bamboleo = Math.sin((f - 5) / 7) * 4;
  const angI = -112 + 100 * orejas + bamboleo;
  const angD = 120 - 108 * orejas + bamboleo * 1.3;
  const parpado = Math.max(0, 0.45 - orejas * 0.5);

  return (
    <g transform={`translate(${x} ${y}) scale(${s * sx} ${s * sy * resp})`} style={{ filter: `saturate(${sat})` }}>
      <Mancha d={blob(-60, -40, 22, 19, 5, 0.15)} fill="#F4FAFF" tinta={T} />
      {([[-40, angI, 1], [36, angD, 2]] as const).map(([ox, a, k]) => (
        <g key={k} transform={`translate(${ox} -220) rotate(${a})`}>
          <Mancha d={blob(0, -64, 24, 74 - k * 6, 30 + k, 0.09)} fill={C} tinta={T} />
          <path d={blob(0, -58, 9, 46, 40 + k, 0.12)} fill={IN} />
        </g>
      ))}
      {/* piernas de palito y patas */}
      <path d="M-24 -20 L-28 -6 M22 -20 L26 -6" stroke={T} strokeWidth={6} strokeLinecap="round" />
      <Mancha d={blob(-30, -4, 20, 9, 12, 0.15)} fill={C} tinta={T} />
      <Mancha d={blob(30, -4, 20, 9, 13, 0.15)} fill={C} tinta={T} />
      <Mancha d={blob(0, -58, 56, 46, 11)} fill={C} tinta={T} />
      <Mancha d={blob(0, -152, 98, 84, 21, 0.06, 11)} fill={C} tinta={T} />
      {/* brazos de palito */}
      <path d={abierta([[-44, -66], [-58, -52], [-62, -30]])} fill="none" stroke={T} strokeWidth={6} strokeLinecap="round" />
      <path d={abierta([[44, -66], [(44 + brazoDer[0]) / 2, (-66 + brazoDer[1]) / 2 + 6], brazoDer])} fill="none" stroke={T} strokeWidth={6} strokeLinecap="round" />
      <OjoSalton x={-36} y={-152} r={23} semilla={101} tinta={T} mira={mira} abierto={ojos} parpado={parpado} piel={C} inclina={-16} />
      <OjoSalton x={34} y={-146} r={19} semilla={102} tinta={T} mira={mira} abierto={ojos} parpado={parpado} piel={C} inclina={16} />
      <ellipse cx={-1} cy={-125} rx={5} ry={4} fill={T} />
      <Boca tipo={boca} />
    </g>
  );
};
