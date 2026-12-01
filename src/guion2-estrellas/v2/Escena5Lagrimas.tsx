import { AbsoluteFill, useCurrentFrame } from "remotion";
import { azar, easeOut, easeOutBack, mezclar, tw, type P2 } from "../../comun/anim";
import { abierta, blob, DefsRudo, escalonar, Mancha, OjoSalton, TexturaPapel } from "../../comun/rudo";
import { TINTA as T } from "./colores";
import { Frasco } from "./Frasco";
import { Lumi } from "./Lumi";
import { Mochi } from "./Mochi";
import { Buho, Luciernagas } from "./extras";

/**
 * Guion 2 v2 (estética rudimentaria, sin letra): el frasco de lágrimas se abre
 * en "¡LÁGRIMAS!" y las lágrimas se vuelven estrellas. LA = frame de la sílaba "LÁ".
 */
export const LA = 96;

const SUELO = 790, MOCHI_X = 860, LUMI_X = 1100;
const FRASCO: P2 = [980, 690];
const LUNA: P2 = [1540, 200];
const PARALAJE_CIELO = 0.35;

const ESTRELLAS = Array.from({ length: 80 }).map((_, i) => {
  const lanzada = i < 26;
  const x = 60 + azar(i * 3 + 1) * 1800;
  const y = -420 + azar(i * 3 + 2) * (lanzada ? 700 : 1080);
  const sale = LA + i * 1.4;
  const llega = lanzada ? sale + 20 : LA + 22 + (i - 26) * 1.5;
  return { x, y, r: 7 + azar(i * 3 + 3) * 9, lanzada, sale, llega, rot: azar(i + 99) * 90 };
});

const CORAZON: P2[] = Array.from({ length: 14 }).map((_, i) => {
  const t = (i / 14) * Math.PI * 2;
  return [520 + 9 * 16 * Math.pow(Math.sin(t), 3), 170 - 9 * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))];
});

/** Estrella dibujada a mano: 4 puntas con contorno + halo. */
const Estrella: React.FC<{ x: number; y: number; r: number; escala: number; rot?: number; luz?: number }> = ({ x, y, r, escala, rot = 0, luz = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${escala})`}>
    <circle r={r * 3} fill="url(#glowEstrellaV2)" opacity={luz} />
    <path transform={`rotate(${rot}) scale(${r})`} d="M0 -1 L0.25 -0.25 L1 0 L0.25 0.25 L0 1 L-0.25 0.25 L-1 0 L-0.25 -0.25Z"
      fill="#FFF3A0" stroke={T} strokeWidth={4 / r} strokeLinejoin="round" />
  </g>
);

export const Guion2LagrimasV2: React.FC = () => {
  const frame = useCurrentFrame();
  const f = escalonar(frame, 2);
  const antes = f < LA;

  const zoom = antes ? tw(f, [0, LA], [1, 1.22]) : tw(f, [LA, LA + 34], [1.22, 1], easeOut);
  const amp = antes ? 0 : tw(f, [LA, LA + 12], [10, 0]);
  const camara = `translate(${980 + amp * Math.sin(f * 2.3)} ${640 + amp * Math.cos(f * 3.1)}) scale(${zoom}) translate(-980 -640)`;
  const elev = tw(f, [175, 290], [0, 1]);
  const bajada = 1150 * elev, subida = 300 * elev;

  const vibra = antes ? tw(f, [30, 95], [0, 5]) * Math.sin(f * 2.1) : 0;
  const brillo = antes ? tw(f, [0, LA], [1.0, 1.5]) : tw(f, [LA, LA + 40], [1.5, 0.35]);
  const rayos = antes ? tw(f, [0, 94], [0.3, 1]) : 0;

  const anticip = antes ? tw(f, [84, 94], [0, 1]) : 0;
  const pataCorcho = antes ? tw(f, [78, 90], [0, 1]) : tw(f, [LA, LA + 10], [1, 0]);
  const brazoMochi: P2 = [80 + 40 * pataCorcho, -90 - 100 * pataCorcho];
  const animo = antes ? 0.25 : tw(f, [LA + 2, LA + 16], [0.25, 1], easeOutBack);
  const color = tw(f, [LA + 2, LA + 18], [0, 1]);
  let salto = 0, sy = 1 - 0.1 * anticip, sx = 1 + 0.07 * anticip;
  if (f >= LA + 4 && f < LA + 20) {
    salto = -50 * Math.sin((Math.PI * (f - LA - 4)) / 16);
    sy = 1.08; sx = 0.94;
  }
  const flota = Math.sin(f / 22) * 10 * elev;
  const giro = Math.sin(f / 30) * 5 * elev;

  const luna = tw(f, [LA + 8, LA + 30], [0, 1]);
  const ojosLuna = f < LA + 40 ? 0.1 : 1;
  const yCielo = bajada * PARALAJE_CIELO;
  const miraArriba: P2 = [0.1, -0.9];

  return (
    <AbsoluteFill style={{ background: "#15173F" }}>
      <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
        <defs>
          <DefsRudo frame={frame} />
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
        </defs>

        <g filter="url(#hervir)">
          <g transform={camara}>
            <rect x={-1000} y={-2000} width={4000} height={3600} fill="url(#cielo2v2)" transform={`translate(0 ${yCielo})`} />

            <g transform={`translate(0 ${yCielo})`}>
              {/* luna */}
              <g transform={`translate(${LUNA[0]} ${LUNA[1]})`}>
                <circle r={330 * luna} fill="url(#glowLunaV2)" />
                <Mancha d={blob(0, 0, 88, 86, 700, 0.05, 11)} fill={mezclar("#7F8199", "#FFEFA0", luna)} tinta={T} />
                <path d={blob(32, 34, 14, 11, 701, 0.2, 7)} fill={mezclar("#6E7088", "#EBD47E", luna)} />
                <path d={blob(-44, -36, 9, 8, 702, 0.2, 7)} fill={mezclar("#6E7088", "#EBD47E", luna)} />
                <OjoSalton x={-26} y={-8} r={16} semilla={711} tinta={T} abierto={ojosLuna} mira={[-0.7, 0.6]} />
                <OjoSalton x={24} y={-6} r={14} semilla={712} tinta={T} abierto={ojosLuna} mira={[-0.7, 0.6]} />
                <path d={luna > 0.5 ? abierta([[-14, 26], [0, 34], [16, 24]]) : abierta([[-10, 28], [10, 28]])} fill="none" stroke={T} strokeWidth={5} strokeLinecap="round" />
              </g>

              {!antes && ESTRELLAS.map((e, i) => {
                if (f < e.llega) return null;
                return <Estrella key={i} x={e.x} y={e.y} r={e.r} rot={e.rot} escala={tw(f, [e.llega, e.llega + 8], [0, 1], easeOutBack)}
                  luz={0.6 + 0.4 * Math.sin(f / 7 + i * 1.7)} />;
              })}

              {/* chorro de lágrimas-luz que sube y revienta */}
              {!antes && ESTRELLAS.filter((e) => e.lanzada).map((e, i) => {
                if (f < e.sale || f > e.llega + 12) return null;
                const bx = FRASCO[0], by = FRASCO[1] - 90;
                if (f < e.llega) {
                  const p = tw(f, [e.sale, e.llega], [0, 1], easeOut);
                  const q = tw(f - 3, [e.sale, e.llega], [0, 1], easeOut);
                  const px = bx + (e.x - bx) * p, py = by + (e.y - by) * p;
                  return (
                    <g key={i}>
                      <line x1={bx + (e.x - bx) * q} y1={by + (e.y - by) * q} x2={px} y2={py} stroke="#BDE7FF" strokeWidth={7} strokeLinecap="round" />
                      <circle cx={px} cy={py} r={26} fill="url(#glowLagrimaV2)" />
                      <path d={blob(px, py, 8, 11, i + 800, 0.12, 6)} fill="#FFFFFF" stroke={T} strokeWidth={4} />
                    </g>
                  );
                }
                const p = tw(f, [e.llega, e.llega + 12], [0, 1], easeOut);
                return (
                  <g key={i}>
                    {Array.from({ length: 6 }).map((_, k) => {
                      const a = (k / 6) * Math.PI * 2 + i;
                      return <line key={k} x1={e.x + Math.cos(a) * 30 * p} y1={e.y + Math.sin(a) * 30 * p} x2={e.x + Math.cos(a) * 52 * p} y2={e.y + Math.sin(a) * 52 * p}
                        stroke="#FFF3A0" strokeWidth={5} strokeLinecap="round" />;
                    })}
                  </g>
                );
              })}

              {/* constelación de corazón */}
              {!antes && (
                <g>
                  <path d={"M" + CORAZON.map((p) => p.join(" ")).join(" L") + "Z"} pathLength={1} fill="none" stroke="#FFF3A0" strokeWidth={3}
                    strokeDasharray="0.02 0.015" strokeDashoffset={0} opacity={tw(f, [LA + 70, LA + 100], [0, 0.8])} />
                  {CORAZON.map(([x, y], i) => {
                    const ini = LA + 40 + i * 2.5;
                    if (f < ini) return null;
                    return <Estrella key={i} x={x} y={y} r={11} rot={i * 13} escala={tw(f, [ini, ini + 8], [0, 1], easeOutBack)} />;
                  })}
                </g>
              )}

              {/* estrellas fugaces: rayas */}
              {[LA + 25, LA + 62, LA + 105, LA + 150].map((t0, i) => {
                const p = (f - t0) / 26;
                if (p < 0 || p > 1) return null;
                const x = 1500 + i * 150 - 1300 * p, y = -250 + i * 90 + 590 * p;
                return (
                  <g key={i}>
                    <line x1={x} y1={y} x2={x + 240} y2={y - 109} stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" strokeDasharray="40 22" />
                    <Estrella x={x} y={y} r={14} escala={1} rot={f * 6} />
                  </g>
                );
              })}
            </g>

            {/* colina y árbol */}
            <g transform={`translate(0 ${bajada})`} style={{ filter: `brightness(${0.8 + 0.35 * luna})` }}>
              <path d="M-800 1500 L-800 760 Q -100 640 400 720 Q 900 690 1300 740 Q 1900 660 2700 760 L2700 1500Z" fill="#26365F" stroke={T} strokeWidth={6} />
              <g transform="translate(560 770)">
                <Mancha d="M-18 4 Q-12 -90 -30 -150 L28 -150 Q12 -90 20 4Z" fill="#4A3352" tinta={T} />
                <Mancha d={blob(-60, -195, 72, 62, 900, 0.1)} fill="#2C6A5E" tinta={T} />
                <Mancha d={blob(62, -205, 74, 64, 901, 0.1)} fill="#2C6A5E" tinta={T} />
                <Mancha d={blob(0, -265, 84, 70, 902, 0.1)} fill="#2C6A5E" tinta={T} />
              </g>
              <Buho t={49.15 + f / 30} estado={antes || f < LA + 30 ? "despierto" : "baila"} mira={antes ? [0.8, 0.5] : [0.5, -0.8]} />
              <Luciernagas t={49.15 + f / 30} n={10} centro={FRASCO} radio={antes ? 140 : 300} modo={antes ? "espiral" : "estalla"} p={antes ? 0.7 : tw(f, [LA, LA + 80], [0, 1], easeOut)} semilla={2} />
              <path d="M-800 1500 L-800 900 Q 300 760 980 785 Q 1600 800 2700 930 L2700 1500Z" fill="#2C4E6E" stroke={T} strokeWidth={6} />
              {Array.from({ length: 30 }).map((_, i) => {
                const x = azar(i + 950) * 2000 - 40, y = 860 + azar(i + 960) * 200;
                return <path key={i} d={`M${x} ${y} l-6 -16 M${x + 10} ${y} l2 -18`} stroke="#1B3350" strokeWidth={4} strokeLinecap="round" />;
              })}
            </g>

            {/* personajes con el frasco */}
            <g transform={`translate(0 ${-subida + flota})`}>
              <g transform={`rotate(${giro} 980 700)`}>
                <Lumi f={f} x={LUMI_X} y={SUELO + salto * 0.8} sx={sx} sy={sy} brazoIzq={[-78, -85]} bocaAbierta={!antes && f < LA + 30}
                  mira={antes ? [-0.6, 0.5] : miraArriba} />
                <Frasco f={f} x={FRASCO[0] + vibra} y={FRASCO[1] + salto * 0.9} brillo={brillo} rayos={rayos} corcho={antes} />
                <Mochi f={f} x={MOCHI_X} y={SUELO + salto} sx={sx} sy={sy} animo={animo} brazoDer={brazoMochi}
                  boca={antes ? "linea" : f < LA + 26 ? "o" : "abierta"} sat={0.5 + 0.5 * color} bri={0.85 + 0.15 * color} rubor={0.5}
                  mira={antes ? [0.6, 0.5] : f < LA + 50 ? miraArriba : [0.7, -0.2]} />
              </g>
            </g>

            {!antes && f < LA + 40 && (() => {
              const p = (f - LA) / 40;
              return <path transform={`translate(${FRASCO[0] + 260 * p} ${FRASCO[1] - 78 - 900 * p + 700 * p * p}) rotate(${720 * p})`}
                d={blob(0, 0, 25, 15, 650, 0.12, 8)} fill="#C08A5A" stroke={T} strokeWidth={6} />;
            })()}
          </g>
        </g>

        <TexturaPapel grano={0.2} papel={0.35} />
        {!antes && f < LA + 4 && <rect x={0} y={0} width={1920} height={1080} fill="#DFF4FF" opacity={f < LA + 2 ? 0.7 : 0.3} />}
      </svg>
    </AbsoluteFill>
  );
};
