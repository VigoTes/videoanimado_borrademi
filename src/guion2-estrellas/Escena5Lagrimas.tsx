import { AbsoluteFill, useCurrentFrame } from "remotion";
import { azar, easeIn, easeOut, easeOutBack, mezclar, tw, type P2 } from "../comun/anim";
import { Mejilla, Ojo } from "../comun/cara";
import { Destello } from "../comun/formas";
import { Letra } from "../comun/Letra";
import { TINTA as T } from "./colores";
import { Frasco } from "./Frasco";
import { Lumi } from "./Lumi";
import { Mochi } from "./Mochi";

/**
 * Guion 2, escenas 4→5: crescendo con el frasco brillando y estallido "¡LÁGRIMAS!"
 * en el que las lágrimas se vuelven estrellas. LA = frame de la sílaba "LÁ".
 */
export const LA = 96;

const SUELO = 790, MOCHI_X = 860, LUMI_X = 1100;
const FRASCO: P2 = [980, 690];
const LUNA: P2 = [1540, 200];
const PARALAJE_CIELO = 0.35;

// estrellas con semilla fija: las primeras 30 llegan disparadas desde el frasco
const ESTRELLAS = Array.from({ length: 95 }).map((_, i) => {
  const lanzada = i < 30;
  const x = 60 + azar(i * 3 + 1) * 1800;
  const y = -420 + azar(i * 3 + 2) * (lanzada ? 700 : 1080);
  const sale = LA + i * 1.3;
  const llega = lanzada ? sale + 20 : LA + 22 + (i - 30) * 1.4;
  return { x, y, r: 2.5 + azar(i * 3 + 3) * 4, lanzada, sale, llega };
});

// constelación de corazón
const CORAZON: P2[] = Array.from({ length: 14 }).map((_, i) => {
  const t = (i / 14) * Math.PI * 2;
  return [520 + 9 * 16 * Math.pow(Math.sin(t), 3), 170 - 9 * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))];
});

const EstrellaBrillante: React.FC<{ x: number; y: number; r: number; op: number; escala: number }> = ({ x, y, r, op, escala }) => (
  <g opacity={op} transform={`translate(${x} ${y}) scale(${escala})`}>
    <circle r={r * 5} fill="url(#glowEstrella)" />
    {r > 4.5 ? <Destello x={0} y={0} r={r * 2.2} color="#FFF6B8" /> : <circle r={r} fill="#FFF6B8" />}
  </g>
);

export const Guion2Lagrimas: React.FC = () => {
  const f = useCurrentFrame();
  const antes = f < LA;

  // --- cámara ---
  const zoom = antes ? tw(f, [0, LA], [1, 1.22]) : tw(f, [LA, LA + 34], [1.22, 1], easeOut);
  const amp = antes ? 0 : tw(f, [LA, LA + 12], [8, 0]);
  const camara = `translate(${980 + amp * Math.sin(f * 2.3)} ${640 + amp * Math.cos(f * 3.1)}) scale(${zoom}) translate(-980 -640)`;
  const elev = tw(f, [175, 290], [0, 1]);
  const bajada = 1150 * elev, subida = 300 * elev;

  // --- frasco ---
  const vibra = antes ? tw(f, [30, 95], [0, 4]) * Math.sin(f * 2.1) : 0;
  const brillo = antes ? tw(f, [0, LA], [0.45, 1.5]) : tw(f, [LA, LA + 40], [1.5, 0.35]);
  const rayos = antes ? tw(f, [40, 94], [0, 1]) : 0;

  // --- Mochi: anticipación, pata al corcho, recupera color ---
  const anticip = antes ? tw(f, [84, 94], [0, 1]) : 0;
  const pataCorcho = antes ? tw(f, [78, 90], [0, 1]) : tw(f, [LA, LA + 10], [1, 0]);
  const brazoMochi: P2 = [80 + 40 * pataCorcho, -90 - 100 * pataCorcho];
  const animo = antes ? 0.3 : tw(f, [LA + 2, LA + 16], [0.3, 1], easeOutBack);
  const color = tw(f, [LA + 2, LA + 18], [0, 1]);
  const sq = 1 - 0.1 * anticip, st = 1 + 0.07 * anticip;
  let salto = 0, sy = sq, sx = st;
  if (f >= LA + 4 && f < LA + 20) {
    salto = -50 * Math.sin((Math.PI * (f - LA - 4)) / 16);
    sy = 1.08; sx = 0.94;
  }
  // flotar: suben juntos y se mecen despacio
  const flota = Math.sin(f / 22) * 10 * elev;
  const giro = Math.sin(f / 30) * 5 * elev;

  // --- luna ---
  const luna = tw(f, [LA + 8, LA + 30], [0, 1]);
  const ojosLuna = f < LA + 40 ? 0.1 : f < LA + 46 ? tw(f, [LA + 40, LA + 46], [0.1, 1]) : 1;

  const yCielo = bajada * PARALAJE_CIELO;
  const brilloPaisaje = 0.8 + 0.35 * luna;

  return (
    <AbsoluteFill style={{ background: "#1F2150" }}>
      <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
        <defs>
          <linearGradient id="cielo2" gradientUnits="userSpaceOnUse" x1={0} y1={-1200} x2={0} y2={800}>
            <stop offset="0" stopColor="#14153A" />
            <stop offset="0.6" stopColor="#1F2150" />
            <stop offset="1" stopColor="#3A3577" />
          </linearGradient>
          {[["glowEstrella", "#FFF6B8", 0.9], ["glowLagrima", "#BDE7FF", 0.9], ["glowLuna", "#FFF2B3", 0.6]].map(([id, c, o]) => (
            <radialGradient key={id as string} id={id as string}>
              <stop offset="0" stopColor={c as string} stopOpacity={o as number} />
              <stop offset="0.35" stopColor={c as string} stopOpacity={(o as number) * 0.35} />
              <stop offset="1" stopColor={c as string} stopOpacity={0} />
            </radialGradient>
          ))}
          <linearGradient id="estela" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity={1} />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity={0} />
          </linearGradient>
        </defs>

        <g transform={camara}>
          <rect x={-1000} y={-2000} width={4000} height={3600} fill="url(#cielo2)" transform={`translate(0 ${yCielo})`} />

          {/* ===== cielo (paralaje) ===== */}
          <g transform={`translate(0 ${yCielo})`}>
            {/* luna: se enciende y abre los ojos */}
            <g transform={`translate(${LUNA[0]} ${LUNA[1]})`}>
              <circle r={330 * luna} fill="url(#glowLuna)" />
              <circle r={88} fill={mezclar("#8D8FA8", "#FFF2B3", luna)} stroke={T} strokeWidth={5} />
              <circle cx={30} cy={30} r={14} fill={mezclar("#7E8098", "#F3E29A", luna)} />
              <circle cx={-40} cy={-38} r={9} fill={mezclar("#7E8098", "#F3E29A", luna)} />
              <g opacity={0.35 + 0.65 * luna}>
                <Ojo x={-28} y={-6} rx={9} ry={12} abierto={ojosLuna} tinta={T} />
                <Ojo x={28} y={-6} rx={9} ry={12} abierto={ojosLuna} tinta={T} />
                <path d={luna > 0.5 ? "M-12 18 Q0 30 12 18" : "M-8 22 L8 22"} fill="none" stroke={T} strokeWidth={5} strokeLinecap="round" />
                <g opacity={luna}><Mejilla x={-50} y={16} /><Mejilla x={50} y={16} /></g>
              </g>
            </g>

            {/* estrellas */}
            {!antes && ESTRELLAS.map((e, i) => {
              if (f < e.llega) return null;
              const pop = tw(f, [e.llega, e.llega + 10], [0, 1], easeOutBack);
              const titila = 0.6 + 0.4 * Math.sin(f / 7 + i * 1.7);
              return <EstrellaBrillante key={i} x={e.x} y={e.y} r={e.r} op={titila} escala={pop} />;
            })}

            {/* chorro de luces que sube del frasco y estalla como fuegos artificiales */}
            {!antes && ESTRELLAS.filter((e) => e.lanzada).map((e, i) => {
              if (f < e.sale || f > e.llega + 14) return null;
              if (f < e.llega) {
                const p = tw(f, [e.sale, e.llega], [0, 1], easeOut);
                const px = FRASCO[0] + (e.x - FRASCO[0]) * p, py = FRASCO[1] - 90 + (e.y - FRASCO[1] + 90) * p;
                const q = tw(f - 2, [e.sale, e.llega], [0, 1], easeOut);
                const qx = FRASCO[0] + (e.x - FRASCO[0]) * q, qy = FRASCO[1] - 90 + (e.y - FRASCO[1] + 90) * q;
                return (
                  <g key={i}>
                    <line x1={qx} y1={qy} x2={px} y2={py} stroke="#BDE7FF" strokeWidth={6} strokeLinecap="round" opacity={0.7} />
                    <circle cx={px} cy={py} r={26} fill="url(#glowLagrima)" />
                    <circle cx={px} cy={py} r={6} fill="#FFFFFF" />
                  </g>
                );
              }
              const p = tw(f, [e.llega, e.llega + 14], [0, 1], easeOut);
              return (
                <g key={i} opacity={1 - p}>
                  {Array.from({ length: 8 }).map((_, k) => {
                    const a = (k / 8) * Math.PI * 2;
                    return <circle key={k} cx={e.x + Math.cos(a) * 45 * p} cy={e.y + Math.sin(a) * 45 * p} r={3.5} fill="#FFF6B8" />;
                  })}
                </g>
              );
            })}

            {/* constelación de corazón */}
            {!antes && (
              <g>
                <path d={"M" + CORAZON.map((p) => p.join(" ")).join(" L") + "Z"} pathLength={1} fill="none" stroke="#FFF6B8" strokeWidth={2.5}
                  strokeDasharray={1} strokeDashoffset={tw(f, [LA + 70, LA + 110], [1, 0])} opacity={0.55} />
                {CORAZON.map(([x, y], i) => {
                  const ini = LA + 40 + i * 2.5;
                  if (f < ini) return null;
                  return <EstrellaBrillante key={i} x={x} y={y} r={5} op={0.75 + 0.25 * Math.sin(f / 6 + i)} escala={tw(f, [ini, ini + 10], [0, 1], easeOutBack)} />;
                })}
              </g>
            )}

            {/* estrellas fugaces */}
            {[LA + 25, LA + 62, LA + 105, LA + 150].map((t0, i) => {
              const p = (f - t0) / 26;
              if (p < 0 || p > 1) return null;
              const x0 = 1500 + i * 150, y0 = -250 + i * 90;
              return (
                <g key={i} transform={`translate(${x0 - 1300 * p} ${y0 + 590 * p}) rotate(-24.4)`} opacity={Math.sin(Math.PI * p)}>
                  <rect x={0} y={-3} width={260} height={6} rx={3} fill="url(#estela)" />
                  <circle r={22} fill="url(#glowEstrella)" />
                  <circle r={5} fill="#FFFFFF" />
                </g>
              );
            })}
          </g>

          {/* ===== colina y árbol ===== */}
          <g transform={`translate(0 ${bajada})`} style={{ filter: `brightness(${brilloPaisaje})` }}>
            <path d="M-800 1500 L-800 760 Q -100 640 400 720 Q 900 690 1300 740 Q 1900 660 2700 760 L2700 1500Z" fill="#25385A" />
            <g transform="translate(560 770)">
              <path d="M-18 0 Q-14 -90 -26 -150 L26 -150 Q14 -90 18 0Z" fill="#4A3B52" stroke={T} strokeWidth={5} strokeLinejoin="round" />
              {[[-70, -190, 70], [60, -200, 75], [0, -260, 85], [-20, -175, 60]].map(([cx, cy, r], i) => <circle key={"t" + i} cx={cx} cy={cy} r={r + 5} fill={T} />)}
              {[[-70, -190, 70], [60, -200, 75], [0, -260, 85], [-20, -175, 60]].map(([cx, cy, r], i) => <circle key={"c" + i} cx={cx} cy={cy} r={r} fill="#2F5E5A" />)}
              {[[-75, -198, 50], [50, -212, 52], [-6, -272, 62]].map(([cx, cy, r], i) => <circle key={"l" + i} cx={cx} cy={cy} r={r} fill="#3A716B" />)}
            </g>
            <path d="M-800 1500 L-800 900 Q 300 760 980 785 Q 1600 800 2700 930 L2700 1500Z" fill="#2E4A62" stroke={mezclar("#4A6B85", "#8FB3CC", luna)} strokeWidth={8} />
          </g>

          {/* ===== personajes con el frasco ===== */}
          <g transform={`translate(0 ${-subida + flota})`}>
            <g transform={`rotate(${giro} 980 700)`}>
              <Lumi f={f} x={LUMI_X} y={SUELO + salto * 0.8} sx={sx} sy={sy} brazoIzq={[-78, -85]} boca={!antes && f < LA + 30 ? "o" : "omega"} />
              <Frasco f={f} x={FRASCO[0] + vibra} y={FRASCO[1] + salto * 0.9} brillo={brillo} rayos={rayos} corcho={antes} />
              <Mochi f={f} x={MOCHI_X} y={SUELO + salto} sx={sx} sy={sy} animo={animo} brazoDer={brazoMochi}
                boca={antes ? "sonrisa" : f < LA + 26 ? "o" : "omega"} sat={0.45 + 0.55 * color} bri={0.78 + 0.22 * color} />
            </g>
          </g>

          {/* corcho que sale volando */}
          {!antes && f < LA + 40 && (() => {
            const p = (f - LA) / 40;
            return (
              <rect x={-24} y={-14} width={48} height={28} rx={8} fill="#C89B6D" stroke={T} strokeWidth={5}
                transform={`translate(${FRASCO[0] + 260 * p} ${FRASCO[1] - 76 - 900 * p + 700 * p * p}) rotate(${720 * p})`} />
            );
          })()}

          {/* luz que se escapa del corcho antes del estallido */}
          {antes && Array.from({ length: 10 }).map((_, i) => {
            const ini = 30 + i * 6;
            const p = ((f - ini) % 24) / 24;
            if (f < ini) return null;
            return <Destello key={i} x={FRASCO[0] + (azar(i) - 0.5) * 80 * p} y={FRASCO[1] - 90 - p * 160} r={9 * (1 - p)} color="#E6F6FF" op={1 - p} rot={f * 4} />;
          })}
        </g>

        {/* flash suave */}
        {!antes && <rect x={0} y={0} width={1920} height={1080} fill="#E6F6FF" opacity={tw(f, [LA, LA + 6], [0.6, 0], easeIn)} />}
      </svg>

      <Letra texto="ser algo" desde={0} hasta={42} sombra="0 0 18px #BDE7FF, 0 0 40px #8FC9FF" />
      <Letra texto="más que…" desde={46} hasta={LA - 1} sombra="0 0 18px #BDE7FF, 0 0 40px #8FC9FF" />
      <Letra texto="¡LÁGRIMAS!" desde={LA} hasta={235} grande color="#FFF6B8" destello="#FFF6B8"
        sombra="0 0 24px #FFF2B3, 0 0 60px #FFD86B" />
    </AbsoluteFill>
  );
};
