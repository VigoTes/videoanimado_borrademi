import { type P2 } from "../comun/anim";
import { abierta } from "../comun/rudo";
import { circuloMano, GRAFITO, LAPICES, Trazo } from "./hoja";

/** Ángulos en grados: 0 = hacia abajo, positivo = hacia la derecha (+x). [hombro/cadera, codo/rodilla]. */
export type Miembro = [number, number];
export type Cara = "triste" | "neutro" | "feliz" | "grito" | "asombro";

export type PoseP = {
  x: number; y: number; s?: number;
  /** inclinación del torso (grados) y de la cabeza */
  torso?: number; cabeza?: number;
  brazoI?: Miembro; brazoD?: Miembro; piernaI?: Miembro; piernaD?: Miembro;
  /** pelitos: 0 caídos, 1 parados */
  pelos?: number; cara?: Cara; mira?: P2; ojos?: number;
  /** squash & stretch del cuerpo (1 = normal) */
  sx?: number; sy?: number;
  sentado?: boolean;
  rubor?: number;
  /** bufanda roja (0..1, se va dibujando) y flor en el pelo (0..1) */
  bufanda?: number; florPelo?: number;
};

const LB = 46, LP = 58, ALTO_CADERA = 112, ALTO_CUELLO = 92, R_CABEZA = 42;
const rad = (g: number) => (g * Math.PI) / 180;
const paso = (p: P2, ang: number, l: number): P2 => [p[0] + Math.sin(rad(ang)) * l, p[1] + Math.cos(rad(ang)) * l];
const miembro = (raiz: P2, m: Miembro, l: number): P2[] => {
  const a = paso(raiz, m[0], l);
  return [raiz, a, paso(a, m[0] + m[1], l)];
};

const CaraP: React.FC<{ cara: Cara; mira: P2; ojos: number; semilla: number }> = ({ cara, mira, ojos, semilla }) => {
  const [mx, my] = [mira[0] * 7, mira[1] * 6];
  const ojosD = cara === "feliz"
    ? <g>{[-15, 15].map((ex) => <Trazo key={ex} d={abierta([[ex - 8 + mx, -2 + my], [ex + mx, -10 + my], [ex + 8 + mx, -2 + my]])} w={4.5} />)}</g>
    : ojos < 0.3
      ? <g>{[-15, 15].map((ex) => <Trazo key={ex} d={`M${ex - 6 + mx} ${-4 + my} L${ex + 6 + mx} ${-4 + my}`} w={4} />)}</g>
      : <g>{[-15, 15].map((ex) => <ellipse key={ex} cx={ex + mx} cy={-4 + my} rx={cara === "asombro" || cara === "grito" ? 6.5 : 5} ry={(cara === "asombro" || cara === "grito" ? 7.5 : 6) * ojos} fill={GRAFITO} />)}</g>;
  const cejas = cara === "triste"
    ? <g><Trazo d={`M${-24 + mx} ${-14 + my} L${-8 + mx} ${-21 + my}`} w={3.5} /><Trazo d={`M${24 + mx} ${-14 + my} L${8 + mx} ${-21 + my}`} w={3.5} /></g>
    : cara === "asombro" || cara === "grito"
      ? <g><Trazo d={abierta([[-24 + mx, -20 + my], [-15 + mx, -25 + my], [-7 + mx, -21 + my]])} w={3.5} /><Trazo d={abierta([[7 + mx, -21 + my], [15 + mx, -25 + my], [24 + mx, -20 + my]])} w={3.5} /></g>
      : null;
  const bx = mx * 0.7, by = my * 0.5;
  const boca = {
    triste: <Trazo d={abierta([[-10 + bx, 20 + by], [0 + bx, 13 + by], [10 + bx, 20 + by]])} w={4} />,
    neutro: <Trazo d={`M${-7 + bx} ${16 + by} L${7 + bx} ${15 + by}`} w={4} />,
    feliz: <Trazo d={abierta([[-13 + bx, 11 + by], [0 + bx, 21 + by], [13 + bx, 11 + by]])} w={4} />,
    grito: <path d={circuloMano(bx, 17 + by, 11, semilla + 50, 0.15)} fill={GRAFITO} fillOpacity={0.85} stroke={GRAFITO} strokeWidth={4} />,
    asombro: <path d={circuloMano(bx, 17 + by, 6, semilla + 51, 0.1)} fill="none" stroke={GRAFITO} strokeWidth={4} />,
  }[cara];
  return <g>{ojosD}{cejas}{boca}</g>;
};

/**
 * Palito genérico. `rayita` agrega la colita de pelo, la falda en triángulo (y quita los pelitos parados).
 * `y` es la línea del suelo bajo los pies.
 */
export const Palito: React.FC<PoseP & { rayita?: boolean; semilla?: number; enMano?: React.ReactNode; enManoI?: React.ReactNode }> = ({
  x, y, s = 1, torso = 0, cabeza = 0, brazoI = [-25, 10], brazoD = [25, -10], piernaI = [-10, 0], piernaD = [10, 0],
  pelos = 1, cara = "neutro", mira = [0, 0], ojos = 1, sx = 1, sy = 1, sentado = false, rubor = 0, rayita = false, semilla = 1, enMano, enManoI,
  bufanda = 0, florPelo = 0,
}) => {
  const altoCadera = sentado ? 18 : ALTO_CADERA;
  const cadera: P2 = [0, -altoCadera];
  const pI = sentado ? miembro(cadera, [-80, -70], LP) : miembro(cadera, piernaI, LP);
  const pD = sentado ? miembro(cadera, [-95, -60], LP) : miembro(cadera, piernaD, LP);
  // torso: de la cadera hacia arriba, inclinado
  const cuello: P2 = [cadera[0] + Math.sin(rad(torso)) * ALTO_CUELLO, cadera[1] - Math.cos(rad(torso)) * ALTO_CUELLO];
  const hombro: P2 = [cadera[0] + Math.sin(rad(torso)) * (ALTO_CUELLO - 14), cadera[1] - Math.cos(rad(torso)) * (ALTO_CUELLO - 14)];
  const bI = miembro(hombro, brazoI, LB);
  const bD = miembro(hombro, brazoD, LB);
  const cab: P2 = [cuello[0] + Math.sin(rad(torso + cabeza)) * R_CABEZA, cuello[1] - Math.cos(rad(torso + cabeza)) * R_CABEZA];
  const ladoCuerpo = [cadera, [(cadera[0] + cuello[0]) / 2 + 2, (cadera[1] + cuello[1]) / 2] as P2, cuello];
  return (
    <g transform={`translate(${x} ${y}) scale(${s * sx} ${s * sy})`}>
      {rayita && (
        <path d={abierta([[hombro[0] - 4, hombro[1] + 30], [cadera[0] - 34, cadera[1] + 28], [cadera[0] + 34, cadera[1] + 26], [hombro[0] + 4, hombro[1] + 30]])}
          fill="url(#lapiz-rosa)" stroke={GRAFITO} strokeWidth={4.5} strokeLinejoin="round" />
      )}
      <Trazo d={abierta(pI)} />
      <Trazo d={abierta(pD)} />
      <Trazo d={abierta(ladoCuerpo)} />
      <Trazo d={abierta(bI)} />
      <Trazo d={abierta(bD)} />
      {bufanda > 0 && (
        <g transform={`translate(${cuello[0]} ${cuello[1] + 10}) rotate(${torso})`}>
          <path d={abierta([[-22, -2], [0, 8], [22, -2], [0, -9], [-22, -2]])} fill={bufanda >= 0.6 ? "url(#lapiz-rojo)" : "none"} stroke={GRAFITO} strokeWidth={4}
            pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - Math.min(1, bufanda / 0.6)} />
          {bufanda > 0.6 && (
            <path d={abierta([[10, 4], [16, 26 * Math.min(1, (bufanda - 0.6) / 0.4) + 6], [26, 30 * Math.min(1, (bufanda - 0.6) / 0.4) + 4], [20, 2]])}
              fill="url(#lapiz-rojo)" stroke={GRAFITO} strokeWidth={4} strokeLinejoin="round" />
          )}
        </g>
      )}
      {enMano && <g transform={`translate(${bD[2][0]} ${bD[2][1]})`}>{enMano}</g>}
      {enManoI && <g transform={`translate(${bI[2][0]} ${bI[2][1]})`}>{enManoI}</g>}
      <g transform={`translate(${cab[0]} ${cab[1]}) rotate(${torso + cabeza})`}>
        <path d={circuloMano(0, 0, R_CABEZA, semilla * 13)} fill="#FBFAF6" stroke={GRAFITO} strokeWidth={5} strokeLinecap="round" />
        {rayita ? (
          // colita: un rulo al costado
          <Trazo d={abierta([[30, -28], [52, -40], [66, -26], [58, -10], [46, -18], [54, -30], [72, -40]])} w={4.5} />
        ) : (
          [-12, 0, 12].map((px, i) => {
            const caida = (1 - pelos) * (i - 1 === 0 ? 50 : (i - 1) * 70);
            const ang = (i - 1) * 18 + caida + (1 - pelos) * 25;
            const base: P2 = [px * 0.8, -R_CABEZA + 2];
            const p1 = paso(base, 180 + ang * 0.5, 14);
            const p2 = paso(p1, 180 + ang, 14);
            return <Trazo key={i} d={abierta([base, p1, p2])} w={4} />;
          })
        )}
        {rayita && florPelo > 0 && (
          <g transform={`translate(48 -40) scale(${florPelo})`}>
            {[0, 1, 2, 3, 4].map((i) => <path key={i} transform={`rotate(${i * 72})`} d={circuloMano(0, -13, 9, 950 + i, 0.1)} fill="url(#lapiz-rosa)" stroke={GRAFITO} strokeWidth={3.5} />)}
            <circle r={6} fill={LAPICES.amarillo} stroke={GRAFITO} strokeWidth={3} />
          </g>
        )}
        {rubor > 0 && [-27, 27].map((rx) => (
          <g key={rx} opacity={rubor}>
            {[0, 1, 2].map((k) => <Trazo key={k} d={`M${rx - 7 + k * 6} ${12} L${rx - 3 + k * 6} ${4}`} c={LAPICES.rosa} w={3.5} />)}
          </g>
        ))}
        <CaraP cara={cara} mira={mira} ojos={ojos} semilla={semilla} />
      </g>
    </g>
  );
};

/** Posición del ojo izquierdo/derecho en coordenadas de escena (para las lágrimas). */
export const ojoDe = (p: PoseP, lado: -1 | 1): P2 => {
  const s = p.s ?? 1;
  const altoCadera = p.sentado ? 18 : ALTO_CADERA;
  const torso = p.torso ?? 0, cabeza = p.cabeza ?? 0;
  const cuello: P2 = [Math.sin(rad(torso)) * ALTO_CUELLO, -altoCadera - Math.cos(rad(torso)) * ALTO_CUELLO];
  const cab: P2 = [cuello[0] + Math.sin(rad(torso + cabeza)) * R_CABEZA, cuello[1] - Math.cos(rad(torso + cabeza)) * R_CABEZA];
  return [p.x + (cab[0] + lado * 15) * s * (p.sx ?? 1), p.y + (cab[1] - 4) * s * (p.sy ?? 1)];
};

/** Lápiz en la mano (para Rayita). */
export const LapizMano: React.FC<{ rot?: number }> = ({ rot = -30 }) => (
  <g transform={`rotate(${rot})`}>
    <path d="M-8 -60 L8 -60 L8 0 L0 16 L-8 0 Z" fill="url(#lapiz-amarillo)" stroke={GRAFITO} strokeWidth={4} strokeLinejoin="round" />
    <Trazo d="M-8 0 L8 0" w={3} />
  </g>
);
