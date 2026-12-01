/**
 * Guion 3, piezas extra (densidad de acciones): Garabatito, la mano del dibujante, el gusanito,
 * la taza, la regadera, los dibujitos del margen, el avión de papel, el arcoíris y el pase de página.
 */
import { azar, type P2 } from "../comun/anim";
import { abierta } from "../comun/rudo";
import { circuloMano, GRAFITO, LAPICES, PAPEL, Trazo } from "./hoja";
import { LapizMano } from "./palitos";
import { SUELO } from "./piezas";

/* ───────── Garabatito: el pedacito de nudo que se volvió mascota ───────── */
export const Garabatito: React.FC<{ x: number; y: number; t: number; s?: number; cara?: "feliz" | "asombro" | "dormido"; salto?: number; mira?: number; rot?: number }> = ({
  x, y, t, s = 1, cara = "feliz", salto = 0, mira = 0, rot = 0,
}) => {
  const pts: P2[] = Array.from({ length: 14 }).map((_, i) => {
    const a = i * 2.25 + azar(70 + i) * 0.8;
    const r = 14 + azar(80 + i) * 14;
    return [Math.cos(a) * r * 1.1, Math.sin(a) * r * 0.9];
  });
  const sy = salto > 0 ? 1.12 : 1;
  const pies = salto > 0 ? 6 : 0;
  return (
    <g transform={`translate(${x} ${y - 30 * s - salto}) rotate(${rot}) scale(${s} ${s * sy})`}>
      <Trazo d={`M-10 24 l-4 ${12 + pies} M10 24 l4 ${12 + pies}`} w={4} />
      <path d={circuloMano(0, 0, 26, 71, 0.2)} fill={PAPEL} stroke="none" />
      <g transform={`rotate(${t * 30})`}><Trazo d={abierta(pts)} w={3.5} /></g>
      {cara === "dormido" ? (
        <g><Trazo d={`M${-12 + mira * 4} -2 l8 0 M${4 + mira * 4} -2 l8 0`} w={3.5} /></g>
      ) : (
        <g>
          <circle cx={-8 + mira * 5} cy={-3} r={cara === "asombro" ? 6 : 5} fill={PAPEL} stroke={GRAFITO} strokeWidth={3} />
          <circle cx={8 + mira * 5} cy={-3} r={cara === "asombro" ? 6 : 5} fill={PAPEL} stroke={GRAFITO} strokeWidth={3} />
          <circle cx={-8 + mira * 7} cy={-3} r={2.4} fill={GRAFITO} />
          <circle cx={8 + mira * 7} cy={-3} r={2.4} fill={GRAFITO} />
          {cara === "feliz" ? <Trazo d={abierta([[-6 + mira * 4, 8], [0 + mira * 4, 13], [6 + mira * 4, 8]])} w={3} /> : <circle cx={mira * 4} cy={10} r={3.5} fill="none" stroke={GRAFITO} strokeWidth={3} />}
        </g>
      )}
    </g>
  );
};

/* ───────── La mano del dibujante (de palito, solo contorno). `punta`: dónde toca el lápiz ───────── */
export const Mano: React.FC<{ punta: P2; desde?: number; s?: number; lapiz?: boolean }> = ({ punta, desde = -35, s = 1, lapiz = true }) => {
  // el brazo entra desde la esquina inferior derecha (ángulo `desde`, en grados desde la horizontal)
  const a = (desde * Math.PI) / 180;
  const palma: P2 = [punta[0] + 70 * s, punta[1] + 70 * s];
  const dir: P2 = [Math.cos(a), -Math.sin(a)];
  const perp: P2 = [-dir[1], dir[0]];
  const largo = 1400;
  return (
    <g>
      <Trazo d={`M${palma[0] + perp[0] * 40 * s} ${palma[1] + perp[1] * 40 * s} L${palma[0] + perp[0] * 40 * s + dir[0] * largo} ${palma[1] + perp[1] * 40 * s - dir[1] * -largo}`} w={6} />
      <Trazo d={`M${palma[0] - perp[0] * 40 * s} ${palma[1] - perp[1] * 40 * s} L${palma[0] - perp[0] * 40 * s + dir[0] * largo} ${palma[1] - perp[1] * 40 * s - dir[1] * -largo}`} w={6} />
      <path d={circuloMano(palma[0], palma[1], 62 * s, 1200)} fill={PAPEL} stroke={GRAFITO} strokeWidth={6} />
      {[0, 1, 2].map((k) => <Trazo key={k} d={`M${palma[0] - 30 * s + k * 14 * s} ${palma[1] - 40 * s + k * 6 * s} L${palma[0] - 60 * s + k * 10 * s} ${palma[1] - 80 * s + k * 26 * s}`} w={6} />)}
      {lapiz && <g transform={`translate(${punta[0]} ${punta[1]}) rotate(-45) scale(${1.3 * s})`}><g transform="translate(0 -16)"><LapizMano rot={0} /></g></g>}
    </g>
  );
};

/* ───────── Gusanito que asoma de la línea del suelo ───────── */
export const Gusanito: React.FC<{ x: number; t: number; asoma: number; mira?: number; baila?: number }> = ({ x, t, asoma, mira = -1, baila = 0 }) => {
  if (asoma <= 0) return null;
  const n = 5;
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const k = n - 1 - i;
        const h = asoma * (k * 16);
        const ox = Math.sin(t * 5 - k * 0.8) * 4 * asoma + baila * k * 5;
        return <path key={i} d={circuloMano(x + ox, SUELO - 8 - h, 12 - k * 0.5, 1300 + k, 0.1)} fill="url(#lapiz-verde)" stroke={GRAFITO} strokeWidth={3.5} />;
      })}
      {asoma > 0.6 && (
        <g transform={`translate(${x + baila * 20} ${SUELO - 8 - asoma * 64})`}>
          <circle cx={-5 + mira * 3} cy={-3} r={2.6} fill={GRAFITO} />
          <circle cx={5 + mira * 3} cy={-3} r={2.6} fill={GRAFITO} />
          <Trazo d={abierta([[-4 + mira * 2, 4], [0 + mira * 2, 7], [4 + mira * 2, 4]])} w={2.5} />
        </g>
      )}
    </g>
  );
};

/* ───────── Taza de chocolate con vapor ───────── */
export const Taza: React.FC<{ x: number; y: number; t: number; p?: number; s?: number }> = ({ x, y, t, p = 1, s = 1 }) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-24 -40 L24 -40 L20 0 L-20 0 Z" fill={p >= 1 ? "url(#lapiz-rojo)" : "none"} stroke={GRAFITO} strokeWidth={4} strokeLinejoin="round"
        pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - Math.min(1, p * 1.5)} />
      {p > 0.6 && <Trazo d={abierta([[24, -32], [38, -28], [36, -12], [21, -10]])} w={4} />}
      {p >= 1 && [0, 1, 2].map((k) => {
        const ph = ((t * 0.7 + k / 3) % 1);
        return <Trazo key={k} d={abierta([[-10 + k * 10, -46 - ph * 50], [-4 + k * 10 + Math.sin(t * 4 + k) * 6, -60 - ph * 50], [-10 + k * 10, -74 - ph * 50]])} w={3} op={1 - ph} />;
      })}
    </g>
  );

/* ───────── Regadera (en la mano) y el chorrito ───────── */
export const Regadera: React.FC<{ rot?: number }> = ({ rot = 0 }) => (
  <g transform={`rotate(${rot})`}>
    <path d="M-30 -40 L26 -40 L22 0 L-26 0 Z" fill="url(#lapiz-azul)" stroke={GRAFITO} strokeWidth={4} strokeLinejoin="round" />
    <Trazo d="M-28 -30 L-70 -56" w={5} />
    <Trazo d={abierta([[-6, -40], [0, -62], [14, -40]])} w={4} />
  </g>
);
export const Chorrito: React.FC<{ de: P2; a: P2; t: number }> = ({ de, a, t }) => (
  <g>
    {Array.from({ length: 8 }).map((_, i) => {
      const ph = ((t * 2.2 + i / 8) % 1);
      const x = de[0] + (a[0] - de[0]) * ph, y = de[1] + (a[1] - de[1]) * ph * ph;
      return <path key={i} d={circuloMano(x, y, 4, 1400 + i, 0.1)} fill={LAPICES.azul} fillOpacity={0.6} stroke={LAPICES.azul} strokeWidth={2} />;
    })}
  </g>
);

/* ───────── Papelería: línea de margen y mancha de café (el cuaderno se nota) ───────── */
export const Papeleria: React.FC = () => (
  <g>
    <line x1={150} y1={-60} x2={150} y2={1140} stroke="#E2483D" strokeWidth={3} opacity={0.35} />
    <circle cx={1785} cy={965} r={62} fill="none" stroke="#9C6B3A" strokeWidth={9} opacity={0.18} />
    <circle cx={1792} cy={970} r={58} fill="none" stroke="#9C6B3A" strokeWidth={3} opacity={0.22} />
  </g>
);

/* ───────── Dibujitos del margen (cobran vida en el crescendo) ───────── */
export const DibujitosMargen: React.FC<{ t: number; vida: number; salta?: number }> = ({ t, vida, salta = 0 }) => {
  const bob = (i: number) => vida * (Math.sin(t * 6 + i * 1.3) * 6) - salta * Math.abs(Math.sin(t * 8 + i)) * 22;
  const mira = vida * 0.8;
  return (
    <g>
      {/* estrellita */}
      <g transform={`translate(80 ${210 + bob(0)})`}>
        <path d="M0 -24 L7 -7 L24 -6 L10 5 L15 22 L0 12 L-15 22 L-10 5 L-24 -6 L-7 -7 Z" fill="url(#lapiz-amarillo)" stroke={GRAFITO} strokeWidth={3.5} strokeLinejoin="round" />
        {vida > 0.3 && <g><circle cx={-4 + mira * 3} cy={0} r={2.2} fill={GRAFITO} /><circle cx={4 + mira * 3} cy={0} r={2.2} fill={GRAFITO} /></g>}
      </g>
      {/* carita */}
      <g transform={`translate(78 ${430 + bob(1)})`}>
        <path d={circuloMano(0, 0, 24, 1501)} fill="none" stroke={GRAFITO} strokeWidth={3.5} />
        <circle cx={-8 + mira * 4} cy={-4} r={2.6} fill={GRAFITO} /><circle cx={8 + mira * 4} cy={-4} r={2.6} fill={GRAFITO} />
        <Trazo d={vida > 0.5 ? abierta([[-9, 7], [0, 14], [9, 7]]) : "M-8 9 L8 9"} w={3} />
      </g>
      {/* perrito de palitos */}
      <g transform={`translate(70 ${650 + bob(2)})`}>
        <Trazo d="M-24 0 L20 0 M-20 0 l-4 20 M-10 0 l2 20 M8 0 l-2 20 M18 0 l4 20" w={3.5} />
        <path d={circuloMano(28, -10, 12, 1502)} fill={PAPEL} stroke={GRAFITO} strokeWidth={3.5} />
        <Trazo d={`M-24 0 l-12 ${-10 - Math.sin(t * 14) * 8 * vida}`} w={3.5} />
        <circle cx={31 + mira * 2} cy={-12} r={2.2} fill={GRAFITO} />
      </g>
      {/* espiral */}
      <g transform={`translate(80 ${880 + bob(3)}) rotate(${vida * t * 60})`}>
        <Trazo d={abierta(Array.from({ length: 10 }).map((_, j) => [Math.cos(j * 0.9) * (4 + j * 2.6), Math.sin(j * 0.9) * (4 + j * 2.6)] as P2))} c={LAPICES.azul} w={3.5} />
      </g>
    </g>
  );
};

/* ───────── Avión de papel ───────── */
export const Avion: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-160 -10 L170 0 L-150 50 L-110 8 Z" fill={PAPEL} stroke={GRAFITO} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-110 8 L170 0 L-90 22 Z" fill="#E6E2D6" stroke={GRAFITO} strokeWidth={4} strokeLinejoin="round" />
  </g>
);

/* ───────── Arcoíris dibujado (p 0..1 se va dibujando) ───────── */
export const Arcoiris: React.FC<{ cx: number; cy: number; r: number; p: number }> = ({ cx, cy, r, p }) =>
  p <= 0 ? null : (
    <g>
      {["rojo", "naranja", "amarillo", "verde", "azul"].map((c, i) => {
        const rr = r - i * 22;
        return <path key={c} d={`M${cx - rr} ${cy} A${rr} ${rr} 0 0 1 ${cx + rr} ${cy}`} fill="none" stroke={LAPICES[c as keyof typeof LAPICES]} strokeWidth={20}
          strokeLinecap="round" opacity={0.8} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - Math.max(0, Math.min(1, p * 1.4 - i * 0.1))} />;
      })}
    </g>
  );

/* ───────── Pase de página (en coordenadas de pantalla). p 0..1 ───────── */
export const PasePagina: React.FC<{ p: number }> = ({ p }) => {
  if (p <= 0 || p >= 1) return null;
  // la hoja que se da vuelta: su borde libre va de derecha a izquierda, y se ve el dorso
  const borde = 1920 * (1 - p);
  const ancho = 1920 * Math.sin(Math.PI * p) * 0.55;
  return (
    <g>
      <rect x={borde} y={0} width={1920 - borde} height={1080} fill="#000" opacity={0.08 * Math.sin(Math.PI * p)} />
      <path d={`M${borde} 0 L${borde + ancho} 0 Q${borde + ancho * 0.9} 540 ${borde + ancho} 1080 L${borde} 1080 Z`} fill="#EFEBE1" stroke={GRAFITO} strokeWidth={4} />
      <rect x={borde} y={0} width={ancho * 0.25} height={1080} fill="#000" opacity={0.08} />
    </g>
  );
};

/** Puntos de un corazón paramétrico (para que la mano lo dibuje con el lápiz). */
export const puntoCorazon = (u: number, cx: number, cy: number, k: number): P2 => {
  const a = u * Math.PI * 2;
  return [cx + k * 16 * Math.pow(Math.sin(a), 3), cy - k * (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a))];
};
export const pathCorazon = (cx: number, cy: number, k: number) =>
  "M" + Array.from({ length: 61 }).map((_, i) => puntoCorazon(i / 60, cx, cy, k).map((v) => v.toFixed(1)).join(" ")).join(" L") + "Z";

