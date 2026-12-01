import { parpadeo, respirar, type P2 } from "../../comun/anim";
import { abierta, blob, Mancha, OjoSalton } from "../../comun/rudo";
import { TINTA as T } from "./colores";
import { BUF, BUF_S, OjoFeliz, Rubor } from "./Mochi";

const H = "#E8A866", M = "#FFDDB3";

/** Lumi v2 (rudimentaria). Siempre a todo color. */
export const Lumi: React.FC<{
  f: number; x: number; y: number; s?: number; sx?: number; sy?: number; rot?: number; bocaAbierta?: boolean;
  brazoIzq?: P2; brazoDer?: P2; mira?: P2; bufanda?: boolean; rubor?: number; feliz?: boolean; sentado?: boolean; cabeza?: number;
}> = ({
  f, x, y, s = 1, sx = 1, sy = 1, rot = 0, bocaAbierta = false, brazoIzq = [-62, -40], brazoDer = [64, -32], mira = [-0.4, 0],
  bufanda = false, rubor = 0, feliz = false, sentado = false, cabeza = 0,
}) => {
  const resp = respirar(f, 25);
  const ojos = parpadeo(f, 17);
  const puntas = Math.sin((f - 8) / 6) * 8;
  const baja = sentado ? 18 : 0;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * sx} ${s * sy * resp})`}>
      {sentado ? (
        <g>
          <path d="M-26 -6 L-48 0 M24 -6 L46 0" stroke={T} strokeWidth={6} strokeLinecap="round" />
          <Mancha d={blob(-54, -2, 14, 11, 420, 0.15)} fill={H} tinta={T} />
          <Mancha d={blob(52, -2, 14, 11, 421, 0.15)} fill={H} tinta={T} />
        </g>
      ) : (
        <g>
          <path d="M-24 -20 L-28 -4 M24 -20 L28 -4" stroke={T} strokeWidth={6} strokeLinecap="round" />
          <Mancha d={blob(-30, -4, 21, 10, 420, 0.15)} fill={H} tinta={T} />
          <Mancha d={blob(30, -4, 21, 10, 421, 0.15)} fill={H} tinta={T} />
        </g>
      )}
      <g transform={`translate(0 ${baja})`}>
        <Mancha d={blob(0, -58, 62, 50, 422)} fill={H} tinta={T} />
        <path d={blob(0, -52, 34, 26, 423, 0.15)} fill={M} />
        <g transform={`rotate(${cabeza} 0 -95)`}>
          {[-1, 1].map((lado) => (
            <g key={lado}>
              <Mancha d={blob(lado * 64, -222, 30, 28, 400 + lado, 0.1)} fill={H} tinta={T} />
              <path d={blob(lado * 64, -219, 14, 13, 410 + lado, 0.15)} fill={M} />
            </g>
          ))}
          <Mancha d={blob(0, -156, 98, 88, 424, 0.06, 11)} fill={H} tinta={T} />
          <Mancha d={blob(0, -118, 40, 29, 425, 0.1)} fill={M} tinta={T} sw={5} />
          <Mancha d={blob(0, -130, 12, 8, 426, 0.15, 7)} fill={T} tinta={T} sw={3} />
          {feliz ? (
            <g><OjoFeliz x={-40} y={-162} r={16} /><OjoFeliz x={40} y={-158} r={18} /></g>
          ) : (
            <g>
              <OjoSalton x={-40} y={-164} r={20} semilla={431} tinta={T} mira={mira} abierto={ojos} />
              <OjoSalton x={40} y={-160} r={22} semilla={432} tinta={T} mira={mira} abierto={ojos} />
            </g>
          )}
          <Rubor x={-70} y={-122} op={rubor} />
          <Rubor x={70} y={-118} op={rubor} />
          {bocaAbierta ? <Mancha d={blob(0, -104, 9, 11, 440, 0.12, 7)} fill="#5A1F33" tinta={T} sw={4} />
            : <path d={abierta([[0, -122], [0, -112], [-10, -106]])} fill="none" stroke={T} strokeWidth={4.5} strokeLinecap="round" />}
        </g>
        {bufanda && (
          <g>
            <Mancha d={abierta([[-30, -76], [-52, -48 + puntas], [-78, -30 + puntas * 1.4], [-90, -50 + puntas * 1.4], [-60, -64 + puntas], [-42, -84]]) + "Z"} fill={BUF_S} tinta={T} sw={5} />
            <Mancha d={blob(0, -78, 66, 15, 331, 0.1, 10)} fill={BUF} tinta={T} sw={5} />
          </g>
        )}
        <path d={abierta([[-46, -70], [(-46 + brazoIzq[0]) / 2, (-70 + brazoIzq[1]) / 2 + 6], brazoIzq])} fill="none" stroke={T} strokeWidth={6} strokeLinecap="round" />
        <path d={abierta([[46, -70], [(46 + brazoDer[0]) / 2, (-70 + brazoDer[1]) / 2 + 6], brazoDer])} fill="none" stroke={T} strokeWidth={6} strokeLinecap="round" />
      </g>
    </g>
  );
};
