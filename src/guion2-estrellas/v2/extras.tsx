/**
 * Piezas extra del guion 2 (densidad de acciones): luciérnagas, búho, nube blanca, lluvia,
 * hojas que flotan, constelaciones vivas, soplido y el "tin" al atrapar una lágrima.
 */
import { azar, type P2 } from "../../comun/anim";
import { abierta, blob, Mancha, nubePath, OjoSalton } from "../../comun/rudo";
import { TINTA as T } from "./colores";
import { Constelacion } from "./piezas";

/* ───────── Luciérnagas: el "coro" ───────── */
export type ModoLuciernaga = "pasea" | "curiosa" | "espiral" | "estalla" | "baile";
/**
 * `centro`: hacia dónde se juntan; `modo` cambia el movimiento.
 * `p`: progreso del modo (espiral: se cierran; estalla: salen volando hacia arriba).
 */
export const Luciernagas: React.FC<{ t: number; n?: number; centro: P2; radio?: number; modo?: ModoLuciernaga; p?: number; pulso?: number; semilla?: number }> = ({
  t, n = 9, centro, radio = 260, modo = "pasea", p = 0, pulso = 0, semilla = 0,
}) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const k = i + semilla * 31;
      const fase = azar(k) * Math.PI * 2;
      let x: number, y: number;
      if (modo === "espiral") {
        const a = fase + t * (2.2 + azar(k + 1)) ;
        const r = radio * (1 - 0.65 * p) * (0.6 + 0.4 * azar(k + 2));
        x = centro[0] + Math.cos(a) * r * 1.3; y = centro[1] + Math.sin(a) * r * 0.6 - p * 60;
      } else if (modo === "estalla") {
        const a = -Math.PI / 2 + (azar(k + 3) - 0.5) * 2.4;
        const d = p * (500 + azar(k + 4) * 700);
        x = centro[0] + Math.cos(a) * d + Math.sin(t * 3 + fase) * 20; y = centro[1] + Math.sin(a) * d;
      } else if (modo === "baile") {
        const a = fase + t * 1.4;
        const r = radio * (0.5 + 0.5 * azar(k + 2));
        x = centro[0] + Math.cos(a) * r * 1.4; y = centro[1] + Math.sin(a) * r * 0.5 - Math.abs(Math.sin(t * Math.PI / 0.75 + i)) * 30;
      } else {
        const r = radio * (modo === "curiosa" ? 0.45 : 1) * (0.5 + 0.5 * azar(k + 2));
        x = centro[0] + Math.cos(fase + t * 0.5) * r * 1.4 + Math.sin(t * 1.7 + fase) * 30;
        y = centro[1] + Math.sin(fase * 1.3 + t * 0.4) * r * 0.5 + Math.cos(t * 2.3 + fase) * 18;
      }
      const brilla = 0.55 + 0.45 * Math.sin(t * 5 + fase * 3) + pulso * 0.5;
      return (
        <g key={i} transform={`translate(${x} ${y})`}>
          <circle r={26 + pulso * 10} fill="url(#glowLuciernaga)" opacity={Math.min(1, brilla)} />
          <path d={blob(-3, -5, 6, 4, k + 2000, 0.2, 6)} fill="#DDE6F2" stroke={T} strokeWidth={2.5} opacity={0.8} />
          <path d={blob(0, 0, 5, 4, k + 2100, 0.15, 6)} fill="#E9FF8A" stroke={T} strokeWidth={2.5} />
        </g>
      );
    })}
  </g>
);
/* ───────── Búho del árbol ───────── */
export type EstadoBuho = "dormido" | "gruñon" | "despierto" | "baila";
/** Se posa en una rama del árbol de la colina (árbol en x=560). `t` en segundos. */
export const Buho: React.FC<{ t: number; estado: EstadoBuho; x?: number; y?: number; s?: number; mira?: P2 }> = ({
  t, estado, x = 668, y = 606, s = 0.62, mira = [-0.6, 0.4],
}) => {
  const baila = estado === "baila";
  const golpe = Math.abs(Math.sin((t * Math.PI) / 0.75));
  const bob = baila ? -golpe * 14 : estado === "dormido" ? Math.sin(t * 1.6) * 2 : 0;
  const rot = baila ? Math.sin((t * Math.PI) / 1.5) * 12 : 0;
  const esponja = estado === "despierto" ? 1.08 : 1;
  const ojoI = estado === "dormido" ? 0.08 : estado === "gruñon" ? 0.08 : 1;
  const ojoD = estado === "dormido" ? 0.08 : estado === "gruñon" ? 0.55 : 1;
  const ala = baila ? Math.sin((t * Math.PI) / 0.75) * 50 : estado === "despierto" ? 25 : 0;
  return (
    <g>
      {/* rama */}
      <Mancha d={abierta([[575, 650], [620, 640], [700, 618], [740, 612], [742, 622], [700, 630], [620, 652], [578, 664]]) + "Z"} fill="#4A3352" tinta={T} sw={5} />
      <g transform={`translate(${x} ${y + bob}) rotate(${rot}) scale(${s * esponja} ${s / esponja})`}>
        {/* alas */}
        <g transform={`rotate(${-ala} -62 -50)`}><Mancha d={blob(-66, -40, 22, 46, 3001, 0.12)} fill="#6A4C3A" tinta={T} sw={6} /></g>
        <g transform={`rotate(${ala} 62 -50)`}><Mancha d={blob(66, -40, 22, 46, 3002, 0.12)} fill="#6A4C3A" tinta={T} sw={6} /></g>
        <Mancha d={blob(0, -52, 70, 78, 3003, 0.07, 10)} fill="#8A6448" tinta={T} sw={7} />
        <path d={blob(0, -30, 42, 46, 3004, 0.1)} fill="#C9A27E" />
        {[-14, 0, 14].map((dx) => <path key={dx} d={`M${dx - 6} ${-28 + Math.abs(dx) * 0.3} q6 8 12 0`} fill="none" stroke="#8A6448" strokeWidth={4} strokeLinecap="round" />)}
        {/* orejitas */}
        <Mancha d={abierta([[-50, -110], [-62, -150], [-26, -122]]) + "Z"} fill="#8A6448" tinta={T} sw={6} />
        <Mancha d={abierta([[50, -110], [62, -150], [26, -122]]) + "Z"} fill="#8A6448" tinta={T} sw={6} />
        {/* ojos */}
        <OjoSalton x={-26} y={-92} r={22} semilla={3010} tinta={T} abierto={ojoI} mira={mira} />
        <OjoSalton x={26} y={-90} r={22} semilla={3011} tinta={T} abierto={ojoD} mira={mira} />
        {estado === "gruñon" && <path d="M10 -122 L44 -112" stroke={T} strokeWidth={6} strokeLinecap="round" />}
        <Mancha d={abierta([[-9, -72], [0, -56], [9, -72]]) + "Z"} fill="#F2A23A" tinta={T} sw={4} />
        {/* patitas */}
        <path d="M-18 22 l-6 10 M-18 22 l2 12 M18 22 l-2 12 M18 22 l6 10" stroke="#F2A23A" strokeWidth={5} strokeLinecap="round" />
      </g>
      {/* Zzz */}
      {estado === "dormido" && [0, 1, 2].map((k) => {
        const ph = ((t * 0.5 + k / 3) % 1);
        return <text key={k} x={x + 40 + ph * 60} y={y - 110 - ph * 90} fontSize={22 + ph * 22} fontFamily="sans-serif" fontWeight={700}
          fill="#DFF4FF" stroke={T} strokeWidth={3} paintOrder="stroke" opacity={1 - ph}>z</text>;
      })}
      {estado === "gruñon" && (
        <text x={x + 44} y={y - 100} fontSize={34} fontFamily="sans-serif" fontWeight={700} fill="#DFF4FF" stroke={T} strokeWidth={3} paintOrder="stroke">?!</text>
      )}
    </g>
  );
};

/* ───────── Nube blanca esponjosa (cama elástica) ───────── */
export const NubeBlanca: React.FC<{ x: number; y: number; s?: number; aplasta?: number }> = ({ x, y, s = 1, aplasta = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * (1 + aplasta * 0.18)} ${s * (1 - aplasta * 0.3)})`}>
    <path d={nubePath(0, 0, 200, 80, 41)} fill="#EEF2FF" stroke={T} strokeWidth={7} strokeLinejoin="round" />
    <path d={blob(-60, 18, 60, 18, 42, 0.2)} fill="#CFD6F5" opacity={0.7} />
  </g>
);

/* ───────── Lluvia de la nubecita ───────── */
export const Lluvia: React.FC<{ t: number; x: number; y: number; ancho: number; alto: number; op?: number }> = ({ t, x, y, ancho, alto, op = 1 }) =>
  op <= 0 ? null : (
    <g opacity={op}>
      {Array.from({ length: 9 }).map((_, i) => {
        const ph = ((t * 1.8 + azar(i + 500)) % 1);
        const gx = x - ancho / 2 + (i / 8) * ancho + (azar(i + 510) - 0.5) * 20;
        const gy = y + ph * alto;
        return <path key={i} d={`M${gx} ${gy} l-3 18`} stroke="#9FB6D8" strokeWidth={5} strokeLinecap="round" opacity={1 - ph * 0.6} />;
      })}
    </g>
  );

/* ───────── Hojas y pasto que flotan hacia arriba (crescendo) ───────── */
export const Flotan: React.FC<{ t: number; p: number; n?: number }> = ({ t, p, n = 16 }) =>
  p <= 0 ? null : (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const x0 = 200 + azar(i + 600) * 1500;
        const y0 = 760 + azar(i + 610) * 120;
        const sube = p * (300 + azar(i + 620) * 500);
        const x = x0 + Math.sin(t * 2 + i) * 30 * p;
        const y = y0 - sube;
        const hoja = i % 3 !== 0;
        return hoja
          ? <path key={i} transform={`translate(${x} ${y}) rotate(${t * 90 + i * 40})`} d={blob(0, 0, 14, 7, i + 630, 0.15, 6)} fill="#2C6A5E" stroke={T} strokeWidth={3.5} opacity={Math.min(1, p * 3)} />
          : <path key={i} d={`M${x} ${y} l-4 -18`} stroke="#3F6E8E" strokeWidth={4} strokeLinecap="round" opacity={Math.min(1, p * 3)} />;
      })}
    </g>
  );

/* ───────── Constelación viva: se mece y saluda con una "patita" de estrellas ───────── */
export const ConstelacionViva: React.FC<{
  puntos: P2[]; lineas: [number, number][]; q: number; p: number;
  /** de qué punto sale el brazo y su ángulo (grados, 0 = derecha, -90 = arriba); `vida` 0..1 */
  hombro: number; angulo: number; vida: number; dx?: number; dy?: number; rot?: number;
}> = ({ puntos, lineas, q, p, hombro, angulo, vida, dx = 0, dy = 0, rot = 0 }) => {
  const [hx, hy] = puntos[hombro];
  const a = (angulo * Math.PI) / 180;
  const codo: P2 = [hx + Math.cos(a) * 55, hy + Math.sin(a) * 55];
  const mano: P2 = [codo[0] + Math.cos(a - 0.4) * 50, codo[1] + Math.sin(a - 0.4) * 50];
  const c = puntos.reduce((s, v) => [s[0] + v[0] / puntos.length, s[1] + v[1] / puntos.length], [0, 0]);
  return (
    <g transform={`translate(${dx} ${dy}) rotate(${rot} ${c[0]} ${c[1]})`}>
      <Constelacion puntos={puntos} lineas={lineas} q={q} p={p} />
      {vida > 0 && (
        <g opacity={vida}>
          <polyline points={`${hx},${hy} ${codo[0]},${codo[1]} ${mano[0]},${mano[1]}`} fill="none" stroke="#FFF3A0" strokeWidth={4} strokeDasharray="12 9" strokeLinecap="round" opacity={0.85} />
          {[codo, mano].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y})`}>
              <circle r={30} fill="url(#glowEstrellaV2)" />
              <path transform={`scale(${10})`} d="M0 -1 L0.25 -0.25 L1 0 L0.25 0.25 L0 1 L-0.25 0.25 L-1 0 L-0.25 -0.25Z" fill="#FFF3A0" stroke={T} strokeWidth={0.4} />
            </g>
          ))}
        </g>
      )}
    </g>
  );
};

/* ───────── Soplido (rayitas de viento) ───────── */
export const Soplido: React.FC<{ t: number; de: P2; a: P2; op?: number }> = ({ t, de, a, op = 1 }) =>
  op <= 0 ? null : (
    <g opacity={op}>
      {Array.from({ length: 4 }).map((_, i) => {
        const p = ((t * 30 + i * 7) % 28) / 28;
        const x = de[0] + (a[0] - de[0]) * p, y = de[1] + (a[1] - de[1]) * p + (i - 1.5) * 14 + Math.sin(p * 10 + i) * 8;
        return <path key={i} d={`M${x} ${y} q14 -9 28 0 t28 0`} fill="none" stroke="#DFF4FF" strokeWidth={4.5} strokeLinecap="round" />;
      })}
    </g>
  );

/* ───────── "Tin": anillo y rayitas al atrapar una lágrima ───────── */
export const Tin: React.FC<{ x: number; y: number; p: number }> = ({ x, y, p }) =>
  p <= 0 || p >= 1 ? null : (
    <g opacity={1 - p}>
      <circle cx={x} cy={y} r={20 + 50 * p} fill="none" stroke="#DFF4FF" strokeWidth={5} />
      {Array.from({ length: 6 }).map((_, k) => {
        const a = (k / 6) * Math.PI * 2;
        return <line key={k} x1={x + Math.cos(a) * (30 + 40 * p)} y1={y + Math.sin(a) * (30 + 40 * p)} x2={x + Math.cos(a) * (46 + 56 * p)} y2={y + Math.sin(a) * (46 + 56 * p)}
          stroke="#FFF3A0" strokeWidth={5} strokeLinecap="round" />;
      })}
    </g>
  );
