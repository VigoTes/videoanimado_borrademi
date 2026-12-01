import { azar, mezclar, tw, type P2 } from "../../comun/anim";
import { abierta, blob, Mancha, nubePath, OjoSalton } from "../../comun/rudo";
import { T as TIEMPOS } from "../../comun/tiempos";
import { TINTA as T } from "./colores";

/** Color/brillo de Mochi en la 1.ª parte (vuelve la luz con cada frase). */
export const luzMochi = (t: number) =>
  t < TIEMPOS.borra1 ? 0 :
  t < TIEMPOS.cuida1 ? tw(t, [TIEMPOS.borra1, TIEMPOS.cuida1], [0, 0.15]) :
  t < TIEMPOS.siembra1 ? tw(t, [TIEMPOS.cuida1, TIEMPOS.siembra1], [0.15, 0.35]) :
  t < TIEMPOS.para1 ? tw(t, [TIEMPOS.siembra1, TIEMPOS.para1], [0.35, 0.5]) : 0.5;

export const DefsG2: React.FC = () => (
  <>
    <linearGradient id="cielo2v2" gradientUnits="userSpaceOnUse" x1={0} y1={-1200} x2={0} y2={800}>
      <stop offset="0" stopColor="#0F1033" />
      <stop offset="0.6" stopColor="#1E1C55" />
      <stop offset="1" stopColor="#4A3488" />
    </linearGradient>
    {[["glowEstrellaV2", "#FFF3A0", 0.8], ["glowLagrimaV2", "#BDE7FF", 0.9], ["glowLunaV2", "#FFF0A8", 0.55]].map(([id, c, o]) => (
      <radialGradient key={id as string} id={id as string}>
        <stop offset="0" stopColor={c as string} stopOpacity={o as number} />
        <stop offset="0.35" stopColor={c as string} stopOpacity={(o as number) * 0.3} />
        <stop offset="1" stopColor={c as string} stopOpacity={0} />
      </radialGradient>
    ))}
    <radialGradient id="glowLuciernaga">
      <stop offset="0" stopColor="#E9FF8A" stopOpacity={0.9} />
      <stop offset="0.4" stopColor="#C6FF6A" stopOpacity={0.3} />
      <stop offset="1" stopColor="#C6FF6A" stopOpacity={0} />
    </radialGradient>
  </>
);

export const Cielo: React.FC = () => <rect x={-2000} y={-2400} width={6000} height={5200} fill="url(#cielo2v2)" />;

/** Estrella dibujada a mano: 4 puntas con contorno + halo. */
export const Estrella: React.FC<{ x: number; y: number; r: number; escala?: number; rot?: number; luz?: number }> = ({ x, y, r, escala = 1, rot = 0, luz = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${escala})`}>
    <circle r={r * 3} fill="url(#glowEstrellaV2)" opacity={luz} />
    <path transform={`rotate(${rot}) scale(${r})`} d="M0 -1 L0.25 -0.25 L1 0 L0.25 0.25 L0 1 L-0.25 0.25 L-1 0 L-0.25 -0.25Z"
      fill="#FFF3A0" stroke={T} strokeWidth={4 / r} strokeLinejoin="round" />
  </g>
);

/** Cielo lleno de estrellas (semilla fija). extra = brillo adicional (p. ej. en cada tiempo). */
export const CampoEstrellas: React.FC<{ t: number; n?: number; extra?: number; ancho?: number; alto?: number; x0?: number; y0?: number }> = ({
  t, n = 90, extra = 0, ancho = 2400, alto = 1500, x0 = -240, y0 = -300,
}) => (
  <g>
    {Array.from({ length: n }).map((_, i) => (
      <Estrella key={i} x={x0 + azar(i * 5 + 11) * ancho} y={y0 + azar(i * 5 + 12) * alto} r={5 + azar(i * 5 + 13) * 9} rot={azar(i + 3) * 90}
        escala={1 + extra * 0.35} luz={Math.min(1, 0.55 + 0.4 * Math.sin(t * 4 + i * 1.7) + extra)} />
    ))}
  </g>
);

/** Estrella fugaz (raya punteada). p = progreso 0..1, dir = 1 (←) o -1 (→). */
export const Fugaz: React.FC<{ p: number; x0: number; y0: number; dir?: number }> = ({ p, x0, y0, dir = 1 }) => {
  if (p < 0 || p > 1) return null;
  const x = x0 - dir * 1300 * p, y = y0 + 590 * p;
  return (
    <g>
      <line x1={x} y1={y} x2={x + dir * 240} y2={y - 109} stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" strokeDasharray="40 22" />
      <Estrella x={x} y={y} r={14} rot={p * 300} />
    </g>
  );
};

/** Colina y árbol (como en la escena 5). */
export const Colina: React.FC<{ t: number; luz?: number; mece?: number }> = ({ luz = 0, mece = 0 }) => (
  <g style={{ filter: `brightness(${0.8 + 0.35 * luz})` }}>
    <path d="M-800 1500 L-800 760 Q -100 640 400 720 Q 900 690 1300 740 Q 1900 660 2700 760 L2700 1500Z" fill="#26365F" stroke={T} strokeWidth={6} />
    <g transform={`translate(560 770) rotate(${mece})`}>
      <Mancha d="M-18 4 Q-12 -90 -30 -150 L28 -150 Q12 -90 20 4Z" fill="#4A3352" tinta={T} />
      <Mancha d={blob(-60, -195, 72, 62, 900, 0.1)} fill="#2C6A5E" tinta={T} />
      <Mancha d={blob(62, -205, 74, 64, 901, 0.1)} fill="#2C6A5E" tinta={T} />
      <Mancha d={blob(0, -265, 84, 70, 902, 0.1)} fill="#2C6A5E" tinta={T} />
    </g>
    <path d="M-800 1500 L-800 900 Q 300 760 980 785 Q 1600 800 2700 930 L2700 1500Z" fill="#2C4E6E" stroke={T} strokeWidth={6} />
    {Array.from({ length: 30 }).map((_, i) => {
      const x = azar(i + 950) * 2000 - 40, y = 860 + azar(i + 960) * 200;
      return <path key={i} d={`M${x} ${y} l-6 -16 M${x + 10} ${y} l2 -18`} stroke="#1B3350" strokeWidth={4} strokeLinecap="round" />;
    })}
  </g>
);

/** Luna redonda (apagada → encendida), como en la escena 5. */
export const LunaRedonda: React.FC<{ x: number; y: number; luz: number; ojos?: number; s?: number; guino?: boolean; mira?: P2 }> = ({ x, y, luz, ojos = 0.1, s = 1, guino = false, mira = [-0.7, 0.6] }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={330 * luz} fill="url(#glowLunaV2)" />
    <Mancha d={blob(0, 0, 88, 86, 700, 0.05, 11)} fill={mezclar("#7F8199", "#FFEFA0", luz)} tinta={T} />
    <path d={blob(32, 34, 14, 11, 701, 0.2, 7)} fill={mezclar("#6E7088", "#EBD47E", luz)} />
    <path d={blob(-44, -36, 9, 8, 702, 0.2, 7)} fill={mezclar("#6E7088", "#EBD47E", luz)} />
    <OjoSalton x={-26} y={-8} r={16} semilla={711} tinta={T} abierto={ojos} mira={mira} />
    {guino ? <path d={abierta([[12, -6], [24, -14], [36, -6]])} fill="none" stroke={T} strokeWidth={5} strokeLinecap="round" />
      : <OjoSalton x={24} y={-6} r={14} semilla={712} tinta={T} abierto={ojos} mira={mira} />}
    <path d={luz > 0.5 ? abierta([[-14, 26], [0, 34], [16, 24]]) : abierta([[-10, 28], [10, 28]])} fill="none" stroke={T} strokeWidth={5} strokeLinecap="round" />
  </g>
);

/**
 * Luna creciente con forma de cuenco (columpio). Origen en el centro del círculo exterior.
 * Los personajes se paran en el fondo interior del cuenco: y = +0.5 R.
 */
export const LunaCreciente: React.FC<{ id: string; x: number; y: number; R?: number; rot?: number; feliz?: boolean; risa?: number; children?: React.ReactNode }> = ({
  id, x, y, R = 330, rot = 0, feliz = true, risa = 0, children,
}) => {
  const oy = -R * 0.35, r2 = R * 0.85;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <circle r={R * 1.6} fill="url(#glowLunaV2)" />
      <mask id={id}>
        <circle r={R} fill="#fff" />
        <circle cx={0} cy={oy} r={r2} fill="#000" />
      </mask>
      <g mask={`url(#${id})`}>
        <circle r={R} fill="#FFEFA0" stroke={T} strokeWidth={12} />
        <circle cx={0} cy={oy} r={r2} fill="none" stroke={T} strokeWidth={12} />
        <path d={blob(-R * 0.55, R * 0.55, 22, 16, 730, 0.2, 7)} fill="#EBD47E" />
        <path d={blob(R * 0.6, R * 0.5, 16, 12, 731, 0.2, 7)} fill="#EBD47E" />
      </g>
      {/* carita en la parte gruesa */}
      <g transform={`translate(0 ${R * 0.73})`}>
        {feliz ? (
          <g stroke={T} strokeWidth={6} fill="none" strokeLinecap="round">
            <path d={abierta([[-50, -4], [-38, -14], [-26, -4]])} />
            <path d={abierta([[26, -4], [38, -14], [50, -4]])} />
            {risa > 0.3
              ? <path d={blob(0, 14, 16, 12 * risa, 735, 0.1, 7)} fill="#5A1F33" />
              : <path d={abierta([[-14, 10], [0, 20], [14, 10]])} />}
          </g>
        ) : (
          <g stroke={T} strokeWidth={6} fill="none" strokeLinecap="round">
            <path d={abierta([[-50, -8], [-26, -8]])} />
            <path d={abierta([[26, -8], [50, -8]])} />
          </g>
        )}
      </g>
      {children}
    </g>
  );
};

/** Nubecita oscura. */
export const NubeOscura: React.FC<{ x: number; y: number; s?: number; op?: number }> = ({ x, y, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d={nubePath(0, 0, 120, 62, 19)} fill="#4B4B66" stroke={T} strokeWidth={6 / s} strokeLinejoin="round" />
  </g>
);

/** Humito / polvo que se dispersa. */
export const Humo: React.FC<{ x: number; y: number; p: number; color?: string; n?: number }> = ({ x, y, p, color = "#6C6C88", n = 8 }) =>
  p <= 0 || p >= 1 ? null : (
    <g opacity={1 - p}>
      {Array.from({ length: n }).map((_, i) => {
        const a = (i / n) * Math.PI * 2;
        return <path key={i} d={blob(x + Math.cos(a) * 90 * p, y + Math.sin(a) * 50 * p - 80 * p, 22 * (1 - p * 0.5), 18 * (1 - p * 0.5), i + 1700, 0.2, 7)}
          fill={color} stroke={T} strokeWidth={4} />;
      })}
    </g>
  );

/** Constelación: puntos con estrellas y líneas que se dibujan (p 0..1), estrellas que aparecen (q 0..n). */
export const Constelacion: React.FC<{ puntos: P2[]; lineas: [number, number][]; q: number; p: number }> = ({ puntos, lineas, q, p }) => (
  <g>
    {lineas.map(([a, b], i) => {
      const [x1, y1] = puntos[a], [x2, y2] = puntos[b];
      const l = Math.max(0, Math.min(1, p * lineas.length - i));
      if (l <= 0) return null;
      return <line key={i} x1={x1} y1={y1} x2={x1 + (x2 - x1) * l} y2={y1 + (y2 - y1) * l} stroke="#FFF3A0" strokeWidth={4} strokeDasharray="12 9" strokeLinecap="round" opacity={0.85} />;
    })}
    {puntos.map(([x, y], i) => {
      const e = Math.max(0, Math.min(1, q - i));
      return e > 0 ? <Estrella key={i} x={x} y={y} r={12} escala={e} rot={i * 17} /> : null;
    })}
  </g>
);
