import { parpadeo, respirar, type P2 } from "../../comun/anim";
import { abierta, blob, Mancha, OjoSalton } from "../../comun/rudo";
import { TINTA as T } from "./colores";

const C = "#A9D4EE", IN = "#F4A6BE";

export type BocaRuda = "linea" | "abierta" | "o" | "triste";

const Boca: React.FC<{ tipo: BocaRuda }> = ({ tipo }) => {
  if (tipo === "o") return <Mancha d={blob(4, -112, 11, 14, 91, 0.12, 7)} fill="#5A1F33" tinta={T} sw={5} />;
  if (tipo === "abierta") return <Mancha d="M-18 -120 Q4 -122 24 -124 Q14 -94 -6 -98 Q-16 -104 -18 -120Z" fill="#5A1F33" tinta={T} sw={5} />;
  const d = tipo === "triste" ? abierta([[-14, -106], [2, -114], [18, -107]]) : abierta([[-16, -118], [0, -110], [20, -117]]);
  return <path d={d} fill="none" stroke={T} strokeWidth={5} strokeLinecap="round" />;
};

/** Sonrojo rudimentario: rayitas rosadas. */
export const Rubor: React.FC<{ x: number; y: number; op: number }> = ({ x, y, op }) =>
  op <= 0 ? null : (
    <g stroke="#FF6F91" strokeWidth={4.5} strokeLinecap="round" opacity={op}>
      {[-12, 0, 12].map((dx) => <line key={dx} x1={x + dx - 4} y1={y + 6} x2={x + dx + 4} y2={y - 6} />)}
    </g>
  );

/** Ojos felices cerrados (^ ^). */
export const OjoFeliz: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => (
  <path d={abierta([[x - r, y + r * 0.3], [x, y - r * 0.5], [x + r, y + r * 0.3]])} fill="none" stroke={T} strokeWidth={6} strokeLinecap="round" />
);

/** Copito v2 (rudimentario). Origen en los pies. orejas: 0 caídas → 1 paradas. */
export const Copito: React.FC<{
  f: number; x: number; y: number; s?: number; sx?: number; sy?: number; rot?: number;
  orejas: number; boca: BocaRuda; sat?: number; brazoDer?: P2; brazoIzq?: P2; mira?: P2;
  cabeza?: number; rubor?: number; feliz?: boolean; sentado?: boolean; lagrimas?: boolean; espejo?: boolean;
}> = ({
  f, x, y, s = 1, sx = 1, sy = 1, rot = 0, orejas, boca, sat = 1, brazoDer = [62, -40], brazoIzq = [-62, -30],
  mira = [0.3, 0.2], cabeza = 0, rubor = 0, feliz = false, sentado = false, lagrimas = false, espejo = false,
}) => {
  const resp = respirar(f);
  const ojos = parpadeo(f, 3);
  const bamboleo = Math.sin((f - 5) / 7) * 4;
  const angI = -112 + 100 * orejas + bamboleo;
  const angD = 120 - 108 * orejas + bamboleo * 1.3;
  const tristeza = Math.max(0, Math.min(1, (0.75 - orejas) / 0.5));
  const baja = sentado ? 18 : 0;

  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * sx * (espejo ? -1 : 1)} ${s * sy * resp})`} style={{ filter: `saturate(${sat})` }}>
      <g transform={`translate(0 ${baja})`}>
        <Mancha d={blob(-60, -40, 22, 19, 5, 0.15)} fill="#F4FAFF" tinta={T} />
      </g>
      {sentado ? (
        <g>
          <path d="M-26 -6 L-48 0 M22 -6 L44 0" stroke={T} strokeWidth={6} strokeLinecap="round" />
          <Mancha d={blob(-56, -2, 14, 11, 12, 0.15)} fill={C} tinta={T} />
          <Mancha d={blob(52, -2, 14, 11, 13, 0.15)} fill={C} tinta={T} />
        </g>
      ) : (
        <g>
          <path d="M-24 -20 L-28 -6 M22 -20 L26 -6" stroke={T} strokeWidth={6} strokeLinecap="round" />
          <Mancha d={blob(-30, -4, 20, 9, 12, 0.15)} fill={C} tinta={T} />
          <Mancha d={blob(30, -4, 20, 9, 13, 0.15)} fill={C} tinta={T} />
        </g>
      )}
      <g transform={`translate(0 ${baja})`}>
        <Mancha d={blob(0, -58, 56, 46, 11)} fill={C} tinta={T} />
        <path d={abierta([[-44, -66], [(-44 + brazoIzq[0]) / 2 - 6, (-66 + brazoIzq[1]) / 2 + 4], brazoIzq])} fill="none" stroke={T} strokeWidth={6} strokeLinecap="round" />
        <path d={abierta([[44, -66], [(44 + brazoDer[0]) / 2, (-66 + brazoDer[1]) / 2 + 6], brazoDer])} fill="none" stroke={T} strokeWidth={6} strokeLinecap="round" />
        <g transform={`rotate(${cabeza} 0 -95)`}>
          {([[-40, angI, 1], [36, angD, 2]] as const).map(([ox, a, k]) => (
            <g key={k} transform={`translate(${ox} -220) rotate(${a})`}>
              <Mancha d={blob(0, -64, 24, 74 - k * 6, 30 + k, 0.09)} fill={C} tinta={T} />
              <path d={blob(0, -58, 9, 46, 40 + k, 0.12)} fill={IN} />
            </g>
          ))}
          <Mancha d={blob(0, -152, 98, 84, 21, 0.06, 11)} fill={C} tinta={T} />
          {feliz ? (
            <g><OjoFeliz x={-36} y={-150} r={18} /><OjoFeliz x={34} y={-146} r={16} /></g>
          ) : (
            <g>
              <OjoSalton x={-36} y={-152} r={23} semilla={101} tinta={T} mira={mira} abierto={ojos} />
              <OjoSalton x={34} y={-146} r={19} semilla={102} tinta={T} mira={mira} abierto={ojos} />
            </g>
          )}
          {tristeza > 0.05 && !feliz && (
            <g stroke={T} strokeWidth={6} strokeLinecap="round" fill="none" opacity={Math.min(1, tristeza * 1.5)}>
              <path d={abierta([[-62, -180 + 6 * tristeza], [-40, -186 - 2 * tristeza], [-18, -194 - 10 * tristeza]])} />
              <path d={abierta([[16, -190 - 10 * tristeza], [36, -182 - 2 * tristeza], [56, -176 + 6 * tristeza]])} />
            </g>
          )}
          <Rubor x={-62} y={-118} op={rubor} />
          <Rubor x={60} y={-114} op={rubor} />
          {lagrimas && [0, 1].map((k) => {
            const p = ((f + k * 17) % 34) / 34;
            const lx = k ? 36 : -38;
            return <path key={k} d={blob(lx + (k ? 6 : -6), -128 + p * 70, 5, 8, 120 + k, 0.1, 6)} fill="#8EC9F0" stroke={T} strokeWidth={3} opacity={1 - p} />;
          })}
          <ellipse cx={-1} cy={-125} rx={5} ry={4} fill={T} />
          <Boca tipo={boca} />
        </g>
      </g>
    </g>
  );
};
