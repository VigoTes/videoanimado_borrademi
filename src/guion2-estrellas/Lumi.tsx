import { parpadeo, respirar, type P2 } from "../comun/anim";
import { Bola, Boca, Extremidad, Mejilla, Ojo, type TipoBoca } from "../comun/cara";
import { TINTA as T } from "./colores";

const H = "#F2C38B", HS = "#DCA76C", M = "#FFE6C7";

/** Lumi, la osita. Siempre a todo color. Origen en los pies. */
export const Lumi: React.FC<{
  f: number; x: number; y: number; s?: number; sx?: number; sy?: number; rot?: number; boca?: TipoBoca; brazoIzq?: P2;
}> = ({ f, x, y, s = 1, sx = 1, sy = 1, rot = 0, boca = "omega", brazoIzq = [-62, -40] }) => {
  const resp = respirar(f, 25);
  const ojos = parpadeo(f, 17);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * sx} ${s * sy * resp})`}>
      <ellipse cx={0} cy={4} rx={85} ry={12} fill="#00000030" />
      {[-1, 1].map((lado) => (
        <g key={lado}>
          <Bola cx={lado * 66} cy={-222} rx={30} ry={30} color={H} sombra={HS} tinta={T} />
          <circle cx={lado * 66} cy={-220} r={15} fill={M} />
        </g>
      ))}
      <Bola cx={0} cy={-52} rx={66} ry={55} color={H} sombra={HS} tinta={T} />
      <ellipse cx={0} cy={-46} rx={38} ry={30} fill={M} />
      <Bola cx={-32} cy={-8} rx={26} ry={14} color={H} sombra={HS} tinta={T} />
      <Bola cx={32} cy={-8} rx={26} ry={14} color={H} sombra={HS} tinta={T} />
      <Bola cx={0} cy={-155} rx={100} ry={90} color={H} sombra={HS} tinta={T} />
      <Extremidad de={[-46, -70]} a={brazoIzq} ancho={26} color={H} tinta={T} />
      <Extremidad de={[46, -70]} a={[64, -38]} ancho={26} color={H} tinta={T} />
      <ellipse cx={0} cy={-120} rx={42} ry={31} fill={M} stroke={T} strokeWidth={4} />
      <ellipse cx={0} cy={-133} rx={11} ry={8} fill="#4A3442" />
      <Ojo x={-42} y={-162} abierto={ojos} tinta={T} />
      <Ojo x={42} y={-162} abierto={ojos} tinta={T} />
      <Mejilla x={-68} y={-128} />
      <Mejilla x={68} y={-128} />
      <Boca x={0} y={-118} tipo={boca} ancho={9} tinta={T} />
    </g>
  );
};
