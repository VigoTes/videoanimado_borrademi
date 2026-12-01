import { azar, easeOutBack, tw, type P2 } from "../../comun/anim";
import { abierta, blob, cerrada, Mancha, OjoSalton } from "../../comun/rudo";
import { T as TIEMPOS } from "../../comun/tiempos";
import { ARCOIRIS, TINTA as T } from "./colores";
import { Nube } from "./Nube";

/** Saturación del mundo (y de Copito) a lo largo de la 1.ª parte: el color vuelve con cada frase. */
export const satMundo = (t: number) =>
  t < TIEMPOS.borra1 ? 0 :
  t < TIEMPOS.cuida1 ? tw(t, [TIEMPOS.borra1, TIEMPOS.cuida1], [0, 0.15]) :
  t < TIEMPOS.siembra1 ? tw(t, [TIEMPOS.cuida1, TIEMPOS.siembra1], [0.15, 0.35]) :
  t < TIEMPOS.para1 ? tw(t, [TIEMPOS.siembra1, TIEMPOS.para1], [0.35, 0.5]) : 0.5;

export const ROCA: P2 = [690, 800];

export const DefsG1: React.FC = () => (
  <>
    <linearGradient id="cielo1v2" gradientUnits="userSpaceOnUse" x1={0} y1={-1800} x2={0} y2={800}>
      <stop offset="0" stopColor="#5FD3EA" />
      <stop offset="0.6" stopColor="#9BE8F2" />
      <stop offset="1" stopColor="#F2FFF9" />
    </linearGradient>
    <linearGradient id="atardecer" x1={0} y1={0} x2={0} y2={1}>
      <stop offset="0" stopColor="#9C8CF0" />
      <stop offset="0.45" stopColor="#F7A8C8" />
      <stop offset="0.8" stopColor="#FFC49A" />
      <stop offset="1" stopColor="#FFE3A8" />
    </linearGradient>
    <radialGradient id="brillo1v2">
      <stop offset="0" stopColor="#FFF3A0" stopOpacity={1} />
      <stop offset="1" stopColor="#FFF3A0" stopOpacity={0} />
    </radialGradient>
  </>
);

/** Cielo, nubes que pasan, colinas y pasto (igual que en la escena 5). */
export const Paisaje: React.FC<{ t: number; sat: number; brotes?: number; temblor?: number }> = ({ t, sat, brotes = 0, temblor = 0 }) => {
  const f = t * 30;
  return (
    <g style={{ filter: `saturate(${sat})` }}>
      <rect x={-1200} y={-3200} width={4400} height={4400} fill="url(#cielo1v2)" />
      {[0, 1, 2, 3].map((i) => (
        <Nube key={i} x={((i * 610 + f * (0.5 + i * 0.15)) % 2500) - 300} y={140 + (i % 2) * 120} s={0.8 + (i % 3) * 0.25}
          color="#FFFFFF" tinta={T} semilla={i + 3} />
      ))}
      <path d="M-700 1500 L-700 760 Q 200 640 900 735 Q 1500 660 2600 760 L2600 1500Z" fill="#B5EBC0" stroke={T} strokeWidth={6} />
      <path d="M-700 1500 L-700 830 Q 400 760 960 790 Q 1500 815 2600 770 L2600 1500Z" fill="#7FD98A" stroke={T} strokeWidth={6} />
      {Array.from({ length: 40 }).map((_, i) => {
        const x = azar(i + 700) * 2000 - 40, y = 860 + azar(i + 710) * 200;
        return <path key={i} d={`M${x} ${y} l-6 -16 M${x + 10} ${y} l2 -18 M${x + 20} ${y} l8 -14`} stroke="#3F9C55" strokeWidth={4} strokeLinecap="round" />;
      })}
      <Brotes t={t} n={brotes} temblor={temblor} />
    </g>
  );
};

/** Los 7 brotecitos (mismas posiciones que en la escena 5). n = cuántos han brotado (fraccional). */
export const BROTES = Array.from({ length: 7 }).map((_, i) => [760 + i * 70 + azar(i + 900) * 20, 880 + azar(i + 77) * 70] as P2);
export const Brotes: React.FC<{ t: number; n: number; temblor?: number }> = ({ t, n, temblor = 0 }) => (
  <g>
    {BROTES.map(([x, y], i) => {
      const e = Math.max(0, Math.min(1, n - i));
      if (e <= 0) return null;
      const esc = easeOutBack(e);
      const r = temblor * Math.sin(t * 50 + i);
      return (
        <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${esc})`}>
          <path d={abierta([[0, 0], [3, -18], [0, -34]])} stroke={T} strokeWidth={5} fill="none" strokeLinecap="round" />
          <Mancha d={blob(-12, -32, 11, 6, i + 80, 0.15)} fill="#7FD98A" tinta={T} sw={4} />
          <Mancha d={blob(12, -32, 11, 6, i + 90, 0.15)} fill="#7FD98A" tinta={T} sw={4} />
        </g>
      );
    })}
  </g>
);

export const Roca: React.FC<{ x?: number; y?: number }> = ({ x = ROCA[0], y = ROCA[1] }) => (
  <g>
    <Mancha d={blob(x, y - 10, 78, 34, 77, 0.12, 9)} fill="#A9A49C" tinta={T} />
    <path d={abierta([[x - 40, y - 18], [x - 20, y - 24], [x, y - 20]])} stroke={T} strokeWidth={4} fill="none" strokeLinecap="round" />
  </g>
);

/** Lluvia de rayitas bajo una nube. `hasta` = y donde se cortan las gotas (p. ej. el paraguas). */
export const Lluvia: React.FC<{ t: number; x: number; y: number; ancho?: number; hasta?: number; n?: number }> = ({ t, x, y, ancho = 180, hasta = 1080, n = 8 }) => {
  const f = t * 30;
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const p = ((f + i * 9) % 26) / 26;
        const gx = x - ancho / 2 + (i * ancho) / (n - 1), gy = y + 60 + p * 300;
        if (gy > hasta) return null;
        return <line key={i} x1={gx} y1={gy} x2={gx - 3} y2={gy + 18} stroke={T} strokeWidth={5} strokeLinecap="round" />;
      })}
    </g>
  );
};

export const Paraguas: React.FC<{ x: number; y: number; s?: number; rot?: number; abierto?: number }> = ({ x, y, s = 1, rot = 0, abierto = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d={abierta([[0, -10], [0, 150], [-6, 172], [-24, 174], [-30, 160]])} stroke={T} strokeWidth={7} fill="none" strokeLinecap="round" />
    <g transform={`scale(${0.18 + 0.82 * abierto} 1)`}>
      <path d="M-170 0 Q-150 -120 0 -130 Q150 -120 170 0 Q140 -14 114 0 Q85 -14 57 0 Q28 -14 0 0 Q-28 -14 -57 0 Q-85 -14 -114 0 Q-140 -14 -170 0Z"
        fill="#FFD84A" stroke={T} strokeWidth={6} strokeLinejoin="round" />
      {[[-100, -50], [-30, -90], [50, -70], [110, -36], [-50, -30], [20, -30]].map(([cx, cy], i) => (
        <path key={i} d={blob(cx, cy, 11, 10, i + 140, 0.15, 6)} fill="#FFFFFF" />
      ))}
    </g>
    <line x1={0} y1={-130} x2={0} y2={-150} stroke={T} strokeWidth={7} strokeLinecap="round" />
  </g>
);

export const Goma: React.FC<{ x: number; y: number; rot?: number; s?: number }> = ({ x, y, rot = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <Mancha d={cerrada([[-70, -32], [70, -36], [74, 30], [-72, 34]])} fill="#FF9EC0" tinta={T} />
    <Mancha d={cerrada([[-10, -35], [30, -36], [32, 32], [-12, 33]])} fill="#6FA8FF" tinta={T} sw={5} />
  </g>
);

export const Regadera: React.FC<{ x: number; y: number; rot?: number; s?: number }> = ({ x, y, rot = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d={abierta([[46, -20], [110, -64], [124, -70]])} stroke={T} strokeWidth={22} fill="none" strokeLinecap="round" />
    <path d={abierta([[46, -20], [110, -64], [124, -70]])} stroke="#8FB7D6" strokeWidth={11} fill="none" strokeLinecap="round" />
    <path d={abierta([[-40, -40], [-76, -30], [-74, 20], [-40, 30]])} stroke={T} strokeWidth={7} fill="none" strokeLinecap="round" />
    <Mancha d={cerrada([[-48, -54], [52, -56], [56, 50], [-52, 52]])} fill="#8FB7D6" tinta={T} />
    <path d="M-36 -54 L36 -55" stroke="#DDEFFF" strokeWidth={6} strokeLinecap="round" />
  </g>
);

/** Garabato gris de tristeza (espiral rayada). */
export const Garabato: React.FC<{ x: number; y: number; s?: number; semilla: number; op?: number; borrado?: number }> = ({ x, y, s = 1, semilla, op = 1, borrado = 0 }) => {
  const pts = Array.from({ length: 22 }).map((_, i): P2 => {
    const a = i * 0.9 + semilla, r = 8 + i * 2.6 + azar(semilla + i) * 8;
    return [Math.cos(a) * r, Math.sin(a) * r * 0.8];
  });
  return (
    <g transform={`translate(${x} ${y}) scale(${s * (1 - borrado)})`} opacity={op * (1 - borrado)}>
      <path d={abierta(pts)} fill="none" stroke="#6E6A70" strokeWidth={6} strokeLinecap="round" />
    </g>
  );
};

/** Flor rudimentaria (pétalos manchados + centro). */
export const Flor: React.FC<{ x: number; y: number; s: number; color: string; i: number; rot?: number }> = ({ x, y, s, color, i, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d={abierta([[0, 0], [4, -24], [0, -44]])} stroke={T} strokeWidth={5} fill="none" strokeLinecap="round" />
    {[0, 1, 2, 3, 4].map((k) => {
      const a = (k / 5) * Math.PI * 2 + i;
      return <Mancha key={k} d={blob(Math.cos(a) * 15, -52 + Math.sin(a) * 15, 13, 12, i * 5 + k, 0.15, 7)} fill={color} tinta={T} sw={4} />;
    })}
    <Mancha d={blob(0, -52, 9, 9, i + 400, 0.2, 6)} fill={i % 2 ? "#FFE66B" : T} tinta={T} sw={4} />
  </g>
);

/** Sol con carita (se mece). */
export const Sol: React.FC<{ x: number; y: number; r?: number; rot?: number; cara?: boolean; feliz?: boolean; t: number }> = ({ x, y, r = 90, rot = 0, cara = true, feliz = false, t }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    {Array.from({ length: 10 }).map((_, i) => {
      const a = (i / 10) * Math.PI * 2 + t * 0.3;
      return <line key={i} x1={Math.cos(a) * (r + 18)} y1={Math.sin(a) * (r + 18)} x2={Math.cos(a) * (r + 50 + (i % 2) * 14)} y2={Math.sin(a) * (r + 50 + (i % 2) * 14)}
        stroke={T} strokeWidth={6} strokeLinecap="round" />;
    })}
    <Mancha d={blob(0, 0, r, r * 0.97, 555, 0.05, 11)} fill="#FFD84A" tinta={T} />
    {cara && (feliz ? (
      <g stroke={T} strokeWidth={6} fill="none" strokeLinecap="round">
        <path d={abierta([[-38, -6], [-26, -18], [-14, -6]])} />
        <path d={abierta([[14, -6], [26, -18], [38, -6]])} />
        <path d={abierta([[-22, 22], [0, 38], [24, 20]])} />
      </g>
    ) : (
      <g>
        <OjoSalton x={-26} y={-10} r={15} semilla={561} tinta={T} mira={[0, 0.3]} />
        <OjoSalton x={24} y={-8} r={13} semilla={562} tinta={T} mira={[0, 0.3]} />
        <path d={abierta([[-18, 24], [0, 34], [20, 22]])} stroke={T} strokeWidth={6} fill="none" strokeLinecap="round" />
      </g>
    ))}
  </g>
);

/** Mar de nubes (filas que se desplazan despacio). */
export const MarDeNubes: React.FC<{ t: number; y: number; color?: string; color2?: string }> = ({ t, y, color = "#FFFFFF", color2 = "#FFE1EE" }) => (
  <g>
    {[0, 1].map((fila) =>
      Array.from({ length: 7 }).map((_, i) => {
        const ancho = 2400;
        const x = ((i * 380 + t * (12 + fila * 10) + fila * 190) % ancho) - 250;
        return <Nube key={fila + "-" + i} x={x} y={y + fila * 90} s={1.5 + azar(i + fila * 9) * 0.6} sy={0.8} color={fila ? color : color2} tinta={T} semilla={i + fila * 7 + 30} />;
      }),
    )}
  </g>
);

/** Confeti pastel cayendo (papelitos que giran). */
export const Confeti: React.FC<{ t: number; desde: number; n?: number }> = ({ t, desde, n = 60 }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const ini = desde + azar(i + 3) * 3;
      const dur = 3.5 + azar(i + 5) * 2;
      const p = ((t - ini) % dur) / dur;
      if (t < ini) return null;
      const x = azar(i) * 1920 + Math.sin(t * 3 + i) * 30, y = -40 + p * 1160;
      const giro = Math.cos(t * 6 + i);
      return <rect key={i} x={-9} y={-5} width={18} height={10} fill={ARCOIRIS[i % 6]} stroke={T} strokeWidth={3}
        transform={`translate(${x} ${y}) rotate(${i * 37 + t * 200}) scale(${giro} 1)`} />;
    })}
  </g>
);
