import { parpadeo, respirar, type P2 } from "../comun/anim";
import { Bola, Extremidad, Mejilla, Ojo } from "../comun/cara";
import { TINTA as T } from "./colores";

const Y = "#FFE071", YS = "#F2C64E", O = "#FFA552";

/** Pío, el pollito. Siempre a todo color. Origen en los pies. */
export const Pio: React.FC<{
  f: number; x: number; y: number; s?: number; sx?: number; sy?: number; alaIzq?: P2; picoAbierto?: boolean;
}> = ({ f, x, y, s = 1, sx = 1, sy = 1, alaIzq = [-92, -70], picoAbierto = false }) => {
  const resp = respirar(f, 20);
  const ojos = parpadeo(f, 11);
  // mechón de 3 plumitas con follow-through
  const mechon = Math.sin((f - 6) / 6) * 7;

  return (
    <g transform={`translate(${x} ${y}) scale(${s * sx} ${s * sy * resp})`}>
      <ellipse cx={0} cy={4} rx={80} ry={12} fill="#00000020" />
      <Bola cx={-26} cy={-6} rx={20} ry={10} color={O} sombra="#E88E3E" tinta={T} />
      <Bola cx={26} cy={-6} rx={20} ry={10} color={O} sombra="#E88E3E" tinta={T} />
      {[-28, 0, 28].map((a, i) => (
        <path key={i} transform={`translate(0 -176) rotate(${a + mechon * (1 + i * 0.3)})`}
          d="M0 0 C-15 -20 -11 -44 0 -50 C11 -44 15 -20 0 0Z" fill={Y} stroke={T} strokeWidth={5} strokeLinejoin="round" />
      ))}
      <Bola cx={0} cy={-92} rx={90} ry={90} color={Y} sombra={YS} tinta={T} />
      <g transform="translate(84 -88) rotate(-25)">
        <ellipse cx={0} cy={0} rx={19} ry={33} fill={Y} stroke={T} strokeWidth={5} />
      </g>
      <Extremidad de={[-68, -92]} a={alaIzq} ancho={28} color={Y} tinta={T} />
      <Ojo x={-30} y={-112} abierto={ojos} tinta={T} />
      <Ojo x={30} y={-112} abierto={ojos} tinta={T} />
      <Mejilla x={-56} y={-84} />
      <Mejilla x={56} y={-84} />
      {picoAbierto ? (
        <g stroke={T} strokeWidth={4} strokeLinejoin="round" fill={O}>
          <path d="M-15 -94 Q0 -108 15 -94 Q0 -90 -15 -94Z" />
          <path d="M-12 -86 Q0 -84 12 -86 Q0 -70 -12 -86Z" fill="#E88E3E" />
        </g>
      ) : (
        <path d="M-15 -92 Q0 -106 15 -92 Q0 -76 -15 -92Z" fill={O} stroke={T} strokeWidth={4} strokeLinejoin="round" />
      )}
    </g>
  );
};
