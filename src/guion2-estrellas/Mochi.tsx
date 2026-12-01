import { parpadeo, respirar, type P2 } from "../comun/anim";
import { Bola, Boca, Extremidad, Mejilla, Ojo, type TipoBoca } from "../comun/cara";
import { TINTA as T } from "./colores";

const C = "#FFF3E2", SH = "#EEDBC2", IN = "#F9B9CB", BUF = "#FF8FAB", BUFS = "#E8728F";

const lerp = (a: number[], b: number[], t: number) => a.map((v, i) => v + (b[i] - v) * t);
// cola: triste (caída por el suelo) → feliz (signo de interrogación)
const COLA_TRISTE = [48, -30, 100, -10, 140, 0, 175, -4, 195, -6, 210, -2, 216, -10];
const COLA_FELIZ = [48, -30, 120, -40, 110, -140, 120, -180, 128, -215, 175, -215, 170, -180];

/** Mochi, el gatito. Origen en los pies. animo: 0 triste → 1 feliz (orejas y cola). */
export const Mochi: React.FC<{
  f: number; x: number; y: number; s?: number; sx?: number; sy?: number; rot?: number;
  animo: number; boca: TipoBoca; sat?: number; bri?: number; brazoDer?: P2; bufanda?: boolean;
}> = ({ f, x, y, s = 1, sx = 1, sy = 1, rot = 0, animo, boca, sat = 1, bri = 1, brazoDer = [60, -40], bufanda = true }) => {
  const resp = respirar(f);
  const ojos = parpadeo(f, 5);
  const bamboleo = Math.sin((f - 5) / 8) * 3;
  const angOreja = -48 + 40 * animo + bamboleo;
  const c = lerp(COLA_TRISTE, COLA_FELIZ, animo);
  const vaiven = Math.sin(f / 10) * 10 * animo;
  c[10] += vaiven; c[12] += vaiven; c[8] += vaiven * 0.5;
  for (let i = 0; i < c.length; i += 2) c[i] = -c[i];
  const cola = `M${c[0]} ${c[1]} C${c[2]} ${c[3]} ${c[4]} ${c[5]} ${c[6]} ${c[7]} C${c[8]} ${c[9]} ${c[10]} ${c[11]} ${c[12]} ${c[13]}`;
  const puntas = Math.sin((f - 8) / 6) * 8;

  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * sx} ${s * sy * resp})`} style={{ filter: `saturate(${sat}) brightness(${bri})` }}>
      <ellipse cx={0} cy={4} rx={85} ry={12} fill="#00000030" />
      <path d={cola} fill="none" stroke={T} strokeWidth={30} strokeLinecap="round" />
      <path d={cola} fill="none" stroke={C} strokeWidth={20} strokeLinecap="round" />
      {[-1, 1].map((lado) => (
        <g key={lado} transform={`translate(${lado * 60} -214) rotate(${lado * -angOreja})`}>
          <path d="M-32 16 L-7 -48 Q0 -62 7 -48 L32 16 Z" fill={C} stroke={T} strokeWidth={5} strokeLinejoin="round" />
          <path d="M-17 8 L-3 -32 Q0 -38 3 -32 L17 8 Z" fill={IN} />
        </g>
      ))}
      <Bola cx={0} cy={-52} rx={58} ry={52} color={C} sombra={SH} tinta={T} />
      <Bola cx={-30} cy={-8} rx={25} ry={13} color={C} sombra={SH} tinta={T} />
      <Bola cx={30} cy={-8} rx={25} ry={13} color={C} sombra={SH} tinta={T} />
      <Bola cx={0} cy={-150} rx={104} ry={86} color={C} sombra={SH} tinta={T} />
      {bufanda && (
        <g>
          <path d={`M30 -72 Q52 ${-40 + puntas} 74 ${-30 + puntas * 1.4} L86 ${-48 + puntas * 1.4} Q60 ${-56 + puntas} 44 -80Z`}
            fill={BUFS} stroke={T} strokeWidth={4.5} strokeLinejoin="round" />
          <rect x={-62} y={-86} width={124} height={26} rx={13} fill={BUF} stroke={T} strokeWidth={4.5} />
        </g>
      )}
      <Extremidad de={[-42, -66]} a={[-58, -36]} ancho={22} color={C} tinta={T} />
      <Extremidad de={[42, -66]} a={brazoDer} ancho={22} color={C} tinta={T} />
      <Ojo x={-38} y={-150} abierto={ojos} tinta={T} />
      <Ojo x={38} y={-150} abierto={ojos} tinta={T} />
      <Mejilla x={-64} y={-120} op={0.75} />
      <Mejilla x={64} y={-120} op={0.75} />
      <path d="M-6 -132 L6 -132 L0 -125Z" fill="#F49AB4" stroke="#F49AB4" strokeWidth={3} strokeLinejoin="round" />
      <Boca x={0} y={-120} tipo={boca} ancho={9} tinta={T} />
      {[-1, 1].map((lado) => [-10, 0, 10].map((dy) => (
        <line key={lado + "" + dy} x1={lado * 80} y1={-128 + dy * 0.4} x2={lado * 108} y2={-130 + dy} stroke={T} strokeWidth={3} strokeLinecap="round" />
      )))}
    </g>
  );
};
