import { parpadeo, respirar, type P2 } from "../../comun/anim";
import { abierta, blob, cerrada, Mancha, OjoSalton } from "../../comun/rudo";
import { TINTA as T } from "./colores";

const C = "#FFF1DC", IN = "#F4A6BE", BUF = "#FF7FA0";
export type BocaRuda = "linea" | "abierta" | "o";

const lerp = (a: number[], b: number[], t: number) => a.map((v, i) => v + (b[i] - v) * t);
const COLA_TRISTE = [-48, -26, -100, -8, -150, 0, -185, -4];
const COLA_FELIZ = [-48, -26, -120, -40, -100, -150, -150, -190];

/** Mochi v2 (rudimentario). animo 0 triste → 1 feliz. */
export const Mochi: React.FC<{
  f: number; x: number; y: number; s?: number; sx?: number; sy?: number; rot?: number;
  animo: number; boca: BocaRuda; sat?: number; bri?: number; brazoDer?: P2; mira?: P2;
}> = ({ f, x, y, s = 1, sx = 1, sy = 1, rot = 0, animo, boca, sat = 1, bri = 1, brazoDer = [60, -40], mira = [0.4, 0] }) => {
  const resp = respirar(f);
  const ojos = parpadeo(f, 5);
  const bamboleo = Math.sin((f - 5) / 8) * 3;
  const ang = -46 + 40 * animo + bamboleo;
  const c = lerp(COLA_TRISTE, COLA_FELIZ, animo);
  c[6] += Math.sin(f / 10) * 12 * animo;
  const cola = abierta([[c[0], c[1]], [c[2], c[3]], [c[4], c[5]], [c[6], c[7]]]);
  const parpado = Math.max(0, 0.3 - animo * 0.4);
  const puntas = Math.sin((f - 8) / 6) * 8;

  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * sx} ${s * sy * resp})`} style={{ filter: `saturate(${sat}) brightness(${bri})` }}>
      <path d={cola} fill="none" stroke={T} strokeWidth={28} strokeLinecap="round" />
      <path d={cola} fill="none" stroke={C} strokeWidth={17} strokeLinecap="round" />
      {[-1, 1].map((lado) => (
        <g key={lado} transform={`translate(${lado * 58} -210) rotate(${lado * -ang})`}>
          <Mancha d={cerrada([[-30, 18], [-4, -54], [6, -50], [30, 16]])} fill={C} tinta={T} />
          <path d={cerrada([[-15, 8], [-2, -30], [15, 6]])} fill={IN} />
        </g>
      ))}
      <path d="M-22 -20 L-26 -4 M22 -20 L26 -4" stroke={T} strokeWidth={6} strokeLinecap="round" />
      <Mancha d={blob(-28, -4, 19, 9, 312, 0.15)} fill={C} tinta={T} />
      <Mancha d={blob(28, -4, 19, 9, 313, 0.15)} fill={C} tinta={T} />
      <Mancha d={blob(0, -56, 54, 46, 311)} fill={C} tinta={T} />
      <Mancha d={blob(0, -150, 104, 82, 321, 0.06, 11)} fill={C} tinta={T} />
      {/* bufanda que le dio Lumi */}
      <Mancha d={abierta([[30, -76], [52, -48 + puntas], [78, -30 + puntas * 1.4], [90, -50 + puntas * 1.4], [60, -64 + puntas], [42, -84]]) + "Z"} fill="#E35F82" tinta={T} sw={5} />
      <Mancha d={blob(0, -76, 64, 15, 330, 0.1, 10)} fill={BUF} tinta={T} sw={5} />
      <path d={abierta([[-42, -64], [-56, -50], [-58, -30]])} fill="none" stroke={T} strokeWidth={6} strokeLinecap="round" />
      <path d={abierta([[42, -66], [(42 + brazoDer[0]) / 2, (-66 + brazoDer[1]) / 2 + 6], brazoDer])} fill="none" stroke={T} strokeWidth={6} strokeLinecap="round" />
      <OjoSalton x={-38} y={-152} r={22} semilla={341} tinta={T} mira={mira} abierto={ojos} parpado={parpado} piel={C} inclina={-26} />
      <OjoSalton x={36} y={-148} r={19} semilla={342} tinta={T} mira={mira} abierto={ojos} parpado={parpado} piel={C} inclina={26} />
      <path d="M-7 -126 L7 -127 L0 -118Z" fill="#F08AA8" stroke={T} strokeWidth={4} strokeLinejoin="round" />
      {boca === "o" ? <Mancha d={blob(0, -100, 10, 13, 350, 0.12, 7)} fill="#5A1F33" tinta={T} sw={5} />
        : boca === "abierta" ? <Mancha d="M-16 -112 Q0 -110 18 -114 Q10 -90 -4 -93 Q-14 -98 -16 -112Z" fill="#5A1F33" tinta={T} sw={5} />
        : <path d={abierta([[-14, -110], [-6, -104], [0, -110], [6, -104], [14, -110]])} fill="none" stroke={T} strokeWidth={4.5} strokeLinecap="round" />}
      {[-1, 1].map((lado) => [-8, 6].map((dy) => (
        <path key={lado + "" + dy} d={abierta([[lado * 82, -124 + dy * 0.5], [lado * 98, -126 + dy], [lado * 116, -122 + dy * 1.6]])} fill="none" stroke={T} strokeWidth={4} strokeLinecap="round" />
      )))}
    </g>
  );
};
