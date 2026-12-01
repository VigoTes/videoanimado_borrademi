import { parpadeo, respirar, type P2 } from "../comun/anim";
import { Bola, Boca, Extremidad, Mejilla, Ojo, type TipoBoca } from "../comun/cara";
import { TINTA as T } from "./colores";

const C = "#BFE3F5", SH = "#A3CDE3", IN = "#F9B9CB";

/** Copito, el conejito. Origen en los pies. orejas: 0 caídas → 1 paradas. */
export const Copito: React.FC<{
  f: number; x: number; y: number; s?: number; sx?: number; sy?: number;
  orejas: number; boca: TipoBoca; sat?: number; mejillas?: number; brazoDer?: P2;
}> = ({ f, x, y, s = 1, sx = 1, sy = 1, orejas, boca, sat = 1, mejillas = 0.6, brazoDer = [62, -40] }) => {
  const resp = respirar(f);
  const ojos = parpadeo(f, 3);
  // follow-through: las orejas oscilan con retraso
  const bamboleo = Math.sin((f - 5) / 7) * 4;
  const angI = -118 + 108 * orejas + bamboleo;
  const angD = 118 - 108 * orejas + bamboleo;

  return (
    <g transform={`translate(${x} ${y}) scale(${s * sx} ${s * sy * resp})`} style={{ filter: `saturate(${sat})` }}>
      <ellipse cx={0} cy={4} rx={85} ry={12} fill="#00000020" />
      <Bola cx={-64} cy={-42} rx={22} ry={20} color="#EEF8FD" sombra="#D3E8F3" tinta={T} />
      {([[-38, angI], [38, angD]] as const).map(([ox, a], i) => (
        <g key={i} transform={`translate(${ox} -222) rotate(${a})`}>
          <ellipse cx={0} cy={-62} rx={27} ry={72} fill={C} stroke={T} strokeWidth={5} />
          <ellipse cx={0} cy={-58} rx={12} ry={50} fill={IN} />
        </g>
      ))}
      <Bola cx={0} cy={-55} rx={62} ry={55} color={C} sombra={SH} tinta={T} />
      <Bola cx={-32} cy={-8} rx={27} ry={14} color={C} sombra={SH} tinta={T} />
      <Bola cx={32} cy={-8} rx={27} ry={14} color={C} sombra={SH} tinta={T} />
      <Bola cx={0} cy={-150} rx={102} ry={92} color={C} sombra={SH} tinta={T} />
      <Extremidad de={[-46, -72]} a={[-64, -38]} color={C} tinta={T} />
      <Extremidad de={[46, -72]} a={brazoDer} color={C} tinta={T} />
      <Ojo x={-36} y={-148} abierto={ojos} tinta={T} />
      <Ojo x={36} y={-148} abierto={ojos} tinta={T} />
      <Mejilla x={-60} y={-118} op={mejillas} />
      <Mejilla x={60} y={-118} op={mejillas} />
      <ellipse cx={0} cy={-128} rx={7} ry={4.5} fill="#F49AB4" />
      <Boca x={0} y={-116} tipo={boca} ancho={11} tinta={T} />
    </g>
  );
};
