/**
 * Estilo "rudimentario" (v2): trazo a mano que hierve (line boil), animación en 2s,
 * formas irregulares y grano de papel. Referencia: la estética 2D de Ben Levin.
 */
import { azar, type P2 } from "./anim";

/** Frame escalonado: la animación avanza cada `n` frames (en 2s = 15 dibujos/s). */
export const escalonar = (frame: number, n = 2) => Math.floor(frame / n) * n;

const cr = (pts: P2[], cerrar: boolean) => {
  const n = pts.length;
  const p = (i: number): P2 => (cerrar ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  const tramos = cerrar ? n : n - 1;
  for (let i = 0; i < tramos; i++) {
    const [p0, p1, p2, p3] = [p(i - 1), p(i), p(i + 1), p(i + 2)];
    const c1: P2 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: P2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return cerrar ? d + "Z" : d;
};

/** Curva suave cerrada que pasa por los puntos. */
export const cerrada = (pts: P2[]) => cr(pts, true);
/** Curva suave abierta que pasa por los puntos. */
export const abierta = (pts: P2[]) => cr(pts, false);

/** Mancha: elipse deformada a mano (determinista por semilla). */
export const blob = (cx: number, cy: number, rx: number, ry: number, semilla: number, irr = 0.07, n = 9) =>
  cerrada(
    Array.from({ length: n }).map((_, i): P2 => {
      const a = (i / n) * Math.PI * 2 + (azar(semilla + i * 0.37) - 0.5) * 0.25;
      const k = 1 + (azar(semilla * 7 + i) - 0.5) * 2 * irr;
      return [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k];
    }),
  );

/** Contorno de nube: lóbulos redondos de tamaño irregular, base más plana. */
export const nubePath = (cx: number, cy: number, rx: number, ry: number, semilla: number, lobulos = 7) => {
  const pasos = 6;
  const pts: P2[] = [];
  for (let l = 0; l < lobulos; l++) {
    const alto = 0.16 + azar(semilla + l) * 0.14;
    for (let k = 0; k < pasos; k++) {
      const t = k / pasos;
      const a = ((l + t) / lobulos) * Math.PI * 2;
      const w = Math.min(1, Math.max(0, (Math.sin(a) - 0.1) / 0.5)); // 0 arriba → 1 base plana
      const lobulo = 0.86 + alto * Math.sin(Math.PI * t);
      const r = lobulo + (0.92 - lobulo) * w;
      pts.push([cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r * (1 - 0.2 * w)]);
    }
  }
  return cerrada(pts);
};

/** Forma con relleno plano y contorno negro irregular. */
export const Mancha: React.FC<{ d: string; fill: string; tinta: string; sw?: number; op?: number }> = ({ d, fill, tinta, sw = 6, op }) => (
  <path d={d} fill={fill} stroke={tinta} strokeWidth={sw} strokeLinejoin="round" opacity={op} />
);

/** Ojo saltón: blanco con pupila negra que mira hacia `mira` (-1..1). parpado 0..1 lo tapa desde arriba. */
export const OjoSalton: React.FC<{
  x: number; y: number; r: number; semilla: number; tinta: string; mira?: P2; abierto?: number; parpado?: number; piel?: string; inclina?: number;
}> = ({ x, y, r, semilla, tinta, mira = [0, 0], abierto = 1, parpado = 0, piel = "#fff", inclina = 0 }) => {
  if (abierto < 0.5)
    return <path d={abierta([[x - r, y], [x, y + r * 0.25], [x + r, y - r * 0.05]])} fill="none" stroke={tinta} strokeWidth={6} strokeLinecap="round" />;
  const blanco = blob(x, y, r, r * 1.1, semilla, 0.06, 8);
  const id = `ojo${semilla}`;
  return (
    <g>
      <clipPath id={id}><path d={blanco} /></clipPath>
      <path d={blanco} fill="#FFFDF6" />
      <circle cx={x + mira[0] * r * 0.4} cy={y + mira[1] * r * 0.4} r={r * 0.42} fill={tinta} clipPath={`url(#${id})`} />
      {parpado > 0 && (
        <g clipPath={`url(#${id})`}>
          <g transform={`rotate(${inclina} ${x} ${y})`}>
            <rect x={x - r * 1.6} y={y - r * 1.6} width={r * 3.2} height={r * 0.5 + r * 2.4 * parpado} fill={piel} />
            <line x1={x - r * 1.6} y1={y - r * 1.1 + r * 2.4 * parpado} x2={x + r * 1.6} y2={y - r * 1.1 + r * 2.4 * parpado} stroke={tinta} strokeWidth={5} />
          </g>
        </g>
      )}
      <path d={blanco} fill="none" stroke={tinta} strokeWidth={5} />
    </g>
  );
};

/** Defs de los filtros: trazo que hierve (cambia cada 3 frames, 4 variantes) y grano. */
export const DefsRudo: React.FC<{ frame: number; temblor?: number }> = ({ frame, temblor = 7 }) => {
  const semilla = Math.floor(frame / 3) % 4;
  return (
    <>
      <filter id="hervir" x={-40} y={-40} width={2000} height={1160} filterUnits="userSpaceOnUse">
        <feTurbulence type="fractalNoise" baseFrequency="0.016" numOctaves={2} seed={semilla + 1} result="ruido" />
        <feDisplacementMap in="SourceGraphic" in2="ruido" scale={temblor} xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <filter id="grano" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={semilla + 10} stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <filter id="papel" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.004 0.009" numOctaves={4} seed={7} />
        <feColorMatrix type="saturate" values="0" />
      </filter>
    </>
  );
};

/** Capas de textura encima de todo (dentro del <svg>, al final). */
export const TexturaPapel: React.FC<{ grano?: number; papel?: number }> = ({ grano = 0.16, papel = 0.3 }) => (
  <g style={{ pointerEvents: "none" }}>
    <rect x={0} y={0} width={1920} height={1080} filter="url(#papel)" opacity={papel} style={{ mixBlendMode: "soft-light" }} />
    <rect x={0} y={0} width={1920} height={1080} filter="url(#grano)" opacity={grano} style={{ mixBlendMode: "multiply" }} />
  </g>
);
