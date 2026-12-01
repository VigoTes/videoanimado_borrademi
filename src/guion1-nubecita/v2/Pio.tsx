import { parpadeo, respirar, type P2 } from "../../comun/anim";
import { abierta, blob, cerrada, Mancha, OjoSalton } from "../../comun/rudo";
import { TINTA as T } from "./colores";

const Y = "#FFD84A", O = "#FF8A3D";

/** Pío v2 (rudimentario). Siempre a todo color. Origen en los pies. */
export const Pio: React.FC<{
  f: number; x: number; y: number; s?: number; sx?: number; sy?: number; alaIzq?: P2; picoAbierto?: boolean; mira?: P2;
}> = ({ f, x, y, s = 1, sx = 1, sy = 1, alaIzq = [-92, -70], picoAbierto = false, mira = [-0.4, 0.1] }) => {
  const resp = respirar(f, 20);
  const ojos = parpadeo(f, 11);
  const mechon = Math.sin((f - 6) / 6) * 8;

  return (
    <g transform={`translate(${x} ${y}) scale(${s * sx} ${s * sy * resp})`}>
      {/* patas de palito con dedos */}
      <path d="M-22 -12 L-24 0 M-24 0 L-38 4 M-24 0 L-22 6 M-24 0 L-10 4 M24 -12 L22 0 M22 0 L8 4 M22 0 L24 6 M22 0 L36 4"
        stroke={O} strokeWidth={6} strokeLinecap="round" fill="none" />
      {/* mechón: 3 pelitos */}
      {[-24, 2, 26].map((a, i) => (
        <path key={i} transform={`translate(${-4 + i * 4} -172) rotate(${a + mechon * (1 + i * 0.4)})`}
          d={abierta([[0, 0], [6, -18], [-2, -38]])} fill="none" stroke={T} strokeWidth={6} strokeLinecap="round" />
      ))}
      <Mancha d={blob(0, -90, 86, 82, 61, 0.06, 11)} fill={Y} tinta={T} />
      <Mancha d={blob(80, -84, 16, 28, 62, 0.15)} fill={Y} tinta={T} />
      <path d={abierta([[-64, -88], [(-64 + alaIzq[0]) / 2, (-88 + alaIzq[1]) / 2 + 8], alaIzq])} fill="none" stroke={T} strokeWidth={6} strokeLinecap="round" />
      <OjoSalton x={-30} y={-116} r={21} semilla={201} tinta={T} mira={mira} abierto={ojos} />
      <OjoSalton x={26} y={-112} r={24} semilla={202} tinta={T} mira={mira} abierto={ojos} />
      {picoAbierto ? (
        <g>
          <Mancha d={cerrada([[-20, -86], [2, -98], [22, -88], [2, -82]])} fill={O} tinta={T} sw={5} />
          <Mancha d={cerrada([[-14, -76], [2, -80], [16, -76], [2, -58]])} fill="#E0662A" tinta={T} sw={5} />
        </g>
      ) : (
        <Mancha d={cerrada([[-20, -84], [2, -96], [22, -86], [0, -68]])} fill={O} tinta={T} sw={5} />
      )}
    </g>
  );
};
