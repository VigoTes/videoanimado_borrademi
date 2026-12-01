import { parpadeo, respirar, type P2 } from "../../comun/anim";
import { abierta, blob, cerrada, Mancha, OjoSalton } from "../../comun/rudo";
import { TINTA as T } from "./colores";

const C = "#FFF1DC", IN = "#F4A6BE";
export const BUF = "#FF7FA0", BUF_S = "#E35F82";
export type BocaRuda = "linea" | "abierta" | "o" | "triste";

const lerp = (a: number[], b: number[], t: number) => a.map((v, i) => v + (b[i] - v) * t);
const COLA_TRISTE = [-48, -26, -100, -8, -150, 0, -185, -4];
const COLA_FELIZ = [-48, -26, -120, -40, -100, -150, -150, -190];

export const Rubor: React.FC<{ x: number; y: number; op: number }> = ({ x, y, op }) =>
  op <= 0 ? null : (
    <g stroke="#FF6F91" strokeWidth={4.5} strokeLinecap="round" opacity={op}>
      {[-12, 0, 12].map((dx) => <line key={dx} x1={x + dx - 4} y1={y + 6} x2={x + dx + 4} y2={y - 6} />)}
    </g>
  );

export const OjoFeliz: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => (
  <path d={abierta([[x - r, y + r * 0.3], [x, y - r * 0.5], [x + r, y + r * 0.3]])} fill="none" stroke={T} strokeWidth={6} strokeLinecap="round" />
);

/** Bufanda rosada suelta (cuando pasa de uno a otro). */
export const Bufanda: React.FC<{ x: number; y: number; rot?: number; s?: number }> = ({ x, y, rot = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <Mancha d={abierta([[-70, -8], [-20, -16], [30, -10], [80, 6], [86, 34], [70, 30], [64, 10], [20, 8], [-30, 10], [-72, 14]]) + "Z"} fill={BUF} tinta={T} sw={5} />
  </g>
);

/** Mochi v2 (rudimentario). animo 0 triste → 1 feliz. */
export const Mochi: React.FC<{
  f: number; x: number; y: number; s?: number; sx?: number; sy?: number; rot?: number;
  animo: number; boca: BocaRuda; sat?: number; bri?: number; brazoDer?: P2; brazoIzq?: P2; mira?: P2;
  bufanda?: boolean; rubor?: number; feliz?: boolean; sentado?: boolean; cabeza?: number; lagrimas?: boolean;
  /** 0..1: la cola se enrosca hacia la derecha (abraza a Lumi) */
  colaAbrazo?: number;
}> = ({
  f, x, y, s = 1, sx = 1, sy = 1, rot = 0, animo, boca, sat = 1, bri = 1, brazoDer = [60, -40], brazoIzq = [-58, -30], mira = [0.4, 0],
  bufanda = true, rubor = 0, feliz = false, sentado = false, cabeza = 0, lagrimas = false, colaAbrazo = 0,
}) => {
  const resp = respirar(f);
  const ojos = parpadeo(f, 5);
  const bamboleo = Math.sin((f - 5) / 8) * 3;
  const ang = -46 + 40 * animo + bamboleo;
  const c = lerp(COLA_TRISTE, COLA_FELIZ, animo);
  c[6] += Math.sin(f / 10) * 12 * animo;
  if (colaAbrazo > 0) {
    const ab = [30, -10, 90, 10, 170, -10, 200, -60 + Math.sin(f / 9) * 6];
    for (let i = 2; i < 8; i++) c[i] = c[i] + (ab[i] - c[i]) * colaAbrazo;
  }
  const cola = abierta([[c[0], c[1]], [c[2], c[3]], [c[4], c[5]], [c[6], c[7]]]);
  const tristeza = Math.max(0, Math.min(1, (0.7 - animo) / 0.5));
  const puntas = Math.sin((f - 8) / 6) * 8;
  const baja = sentado ? 18 : 0;

  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * sx} ${s * sy * resp})`} style={{ filter: `saturate(${sat}) brightness(${bri})` }}>
      <g transform={`translate(0 ${baja})`}>
        <path d={cola} fill="none" stroke={T} strokeWidth={28} strokeLinecap="round" />
        <path d={cola} fill="none" stroke={C} strokeWidth={17} strokeLinecap="round" />
      </g>
      {sentado ? (
        <g>
          <path d="M-24 -6 L-46 0 M22 -6 L44 0" stroke={T} strokeWidth={6} strokeLinecap="round" />
          <Mancha d={blob(-52, -2, 13, 10, 312, 0.15)} fill={C} tinta={T} />
          <Mancha d={blob(50, -2, 13, 10, 313, 0.15)} fill={C} tinta={T} />
        </g>
      ) : (
        <g>
          <path d="M-22 -20 L-26 -4 M22 -20 L26 -4" stroke={T} strokeWidth={6} strokeLinecap="round" />
          <Mancha d={blob(-28, -4, 19, 9, 312, 0.15)} fill={C} tinta={T} />
          <Mancha d={blob(28, -4, 19, 9, 313, 0.15)} fill={C} tinta={T} />
        </g>
      )}
      <g transform={`translate(0 ${baja})`}>
        <Mancha d={blob(0, -56, 54, 46, 311)} fill={C} tinta={T} />
        <g transform={`rotate(${cabeza} 0 -90)`}>
          {[-1, 1].map((lado) => (
            <g key={lado} transform={`translate(${lado * 58} -210) rotate(${lado * -ang})`}>
              <Mancha d={cerrada([[-30, 18], [-4, -54], [6, -50], [30, 16]])} fill={C} tinta={T} />
              <path d={cerrada([[-15, 8], [-2, -30], [15, 6]])} fill={IN} />
            </g>
          ))}
          <Mancha d={blob(0, -150, 104, 82, 321, 0.06, 11)} fill={C} tinta={T} />
          {feliz ? (
            <g><OjoFeliz x={-38} y={-150} r={18} /><OjoFeliz x={36} y={-146} r={16} /></g>
          ) : (
            <g>
              <OjoSalton x={-38} y={-152} r={22} semilla={341} tinta={T} mira={mira} abierto={ojos} />
              <OjoSalton x={36} y={-148} r={19} semilla={342} tinta={T} mira={mira} abierto={ojos} />
            </g>
          )}
          {tristeza > 0.05 && !feliz && (
            <g stroke={T} strokeWidth={6} strokeLinecap="round" fill="none" opacity={Math.min(1, tristeza * 1.5)}>
              <path d={abierta([[-62, -180 + 6 * tristeza], [-40, -186 - 2 * tristeza], [-20, -192 - 10 * tristeza]])} />
              <path d={abierta([[16, -188 - 10 * tristeza], [36, -180 - 2 * tristeza], [56, -174 + 6 * tristeza]])} />
            </g>
          )}
          <Rubor x={-66} y={-118} op={rubor} />
          <Rubor x={64} y={-114} op={rubor} />
          {lagrimas && [0, 1].map((k) => {
            const p = ((f + k * 15) % 30) / 30;
            const lx = k ? 42 : -44;
            return (
              <g key={k} opacity={1 - p}>
                <circle cx={lx} cy={-126 + p * 60} r={16} fill="url(#glowLagrimaV2)" />
                <path d={blob(lx, -126 + p * 60, 5, 8, 360 + k, 0.1, 6)} fill="#DFF4FF" stroke={T} strokeWidth={3} />
              </g>
            );
          })}
          <path d="M-7 -126 L7 -127 L0 -118Z" fill="#F08AA8" stroke={T} strokeWidth={4} strokeLinejoin="round" />
          {boca === "o" ? <Mancha d={blob(0, -100, 10, 13, 350, 0.12, 7)} fill="#5A1F33" tinta={T} sw={5} />
            : boca === "abierta" ? <Mancha d="M-16 -112 Q0 -110 18 -114 Q10 -90 -4 -93 Q-14 -98 -16 -112Z" fill="#5A1F33" tinta={T} sw={5} />
            : boca === "triste" ? <path d={abierta([[-14, -100], [0, -108], [14, -101]])} fill="none" stroke={T} strokeWidth={4.5} strokeLinecap="round" />
            : <path d={abierta([[-14, -110], [-6, -104], [0, -110], [6, -104], [14, -110]])} fill="none" stroke={T} strokeWidth={4.5} strokeLinecap="round" />}
          {[-1, 1].map((lado) => [-8, 6].map((dy) => (
            <path key={lado + "" + dy} d={abierta([[lado * 82, -124 + dy * 0.5], [lado * 98, -126 + dy], [lado * 116, -122 + dy * 1.6]])} fill="none" stroke={T} strokeWidth={4} strokeLinecap="round" />
          )))}
        </g>
        {bufanda && (
          <g>
            <Mancha d={abierta([[30, -76], [52, -48 + puntas], [78, -30 + puntas * 1.4], [90, -50 + puntas * 1.4], [60, -64 + puntas], [42, -84]]) + "Z"} fill={BUF_S} tinta={T} sw={5} />
            <Mancha d={blob(0, -76, 64, 15, 330, 0.1, 10)} fill={BUF} tinta={T} sw={5} />
          </g>
        )}
        <path d={abierta([[-42, -64], [(-42 + brazoIzq[0]) / 2 - 6, (-64 + brazoIzq[1]) / 2 + 4], brazoIzq])} fill="none" stroke={T} strokeWidth={6} strokeLinecap="round" />
        <path d={abierta([[42, -66], [(42 + brazoDer[0]) / 2, (-66 + brazoDer[1]) / 2 + 6], brazoDer])} fill="none" stroke={T} strokeWidth={6} strokeLinecap="round" />
      </g>
    </g>
  );
};
