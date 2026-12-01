import { parpadeo, respirar, type P2 } from "../../comun/anim";
import { abierta, blob, Mancha, OjoSalton } from "../../comun/rudo";
import { TINTA as T } from "./colores";

const H = "#E8A866", M = "#FFDDB3";

/** Lumi v2 (rudimentaria). Siempre a todo color. */
export const Lumi: React.FC<{
  f: number; x: number; y: number; s?: number; sx?: number; sy?: number; rot?: number; bocaAbierta?: boolean; brazoIzq?: P2; mira?: P2;
}> = ({ f, x, y, s = 1, sx = 1, sy = 1, rot = 0, bocaAbierta = false, brazoIzq = [-62, -40], mira = [-0.4, 0] }) => {
  const resp = respirar(f, 25);
  const ojos = parpadeo(f, 17);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * sx} ${s * sy * resp})`}>
      {[-1, 1].map((lado) => (
        <g key={lado}>
          <Mancha d={blob(lado * 64, -222, 30, 28, 400 + lado, 0.1)} fill={H} tinta={T} />
          <path d={blob(lado * 64, -219, 14, 13, 410 + lado, 0.15)} fill={M} />
        </g>
      ))}
      <path d="M-24 -20 L-28 -4 M24 -20 L28 -4" stroke={T} strokeWidth={6} strokeLinecap="round" />
      <Mancha d={blob(-30, -4, 21, 10, 420, 0.15)} fill={H} tinta={T} />
      <Mancha d={blob(30, -4, 21, 10, 421, 0.15)} fill={H} tinta={T} />
      <Mancha d={blob(0, -58, 62, 50, 422)} fill={H} tinta={T} />
      <path d={blob(0, -52, 34, 26, 423, 0.15)} fill={M} />
      <Mancha d={blob(0, -156, 98, 88, 424, 0.06, 11)} fill={H} tinta={T} />
      <path d={abierta([[-46, -70], [(-46 + brazoIzq[0]) / 2, (-70 + brazoIzq[1]) / 2 + 6], brazoIzq])} fill="none" stroke={T} strokeWidth={6} strokeLinecap="round" />
      <path d={abierta([[46, -70], [60, -54], [64, -32]])} fill="none" stroke={T} strokeWidth={6} strokeLinecap="round" />
      <Mancha d={blob(0, -118, 40, 29, 425, 0.1)} fill={M} tinta={T} sw={5} />
      <Mancha d={blob(0, -130, 12, 8, 426, 0.15, 7)} fill={T} tinta={T} sw={3} />
      <OjoSalton x={-40} y={-164} r={20} semilla={431} tinta={T} mira={mira} abierto={ojos} />
      <OjoSalton x={40} y={-160} r={22} semilla={432} tinta={T} mira={mira} abierto={ojos} />
      {bocaAbierta ? <Mancha d={blob(0, -104, 9, 11, 440, 0.12, 7)} fill="#5A1F33" tinta={T} sw={4} />
        : <path d={abierta([[0, -122], [0, -112], [-10, -106]])} fill="none" stroke={T} strokeWidth={4.5} strokeLinecap="round" />}
    </g>
  );
};
