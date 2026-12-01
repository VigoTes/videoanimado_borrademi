import { AbsoluteFill, useCurrentFrame } from "remotion";
import { azar, easeIn, easeOut, easeOutBack, tw } from "../../comun/anim";
import { Corazon } from "../../comun/formas";
import { abierta, blob, DefsRudo, escalonar, Mancha, TexturaPapel } from "../../comun/rudo";
import { ARCOIRIS, TINTA as T } from "./colores";
import { Copito } from "./Copito";
import { Nube } from "./Nube";
import { Pio } from "./Pio";
import { Roca } from "./piezas";

/**
 * Guion 1 v2 (estética rudimentaria, sin letra): crescendo + "¡LÁGRIMAS!".
 * LA = frame exacto de la sílaba "LÁ".
 */
export const LA = 96;

const NUBE: [number, number] = [830, 450];
const COPITO_X = 830, PIO_X = 1090, SUELO = 800;

const Chispa: React.FC<{ x: number; y: number; r: number; color: string; rot?: number; op?: number }> = ({ x, y, r, color, rot = 0, op = 1 }) => (
  <path transform={`translate(${x} ${y}) rotate(${rot}) scale(${r})`} opacity={op}
    d="M0 -1 L0.22 -0.22 L1 0 L0.22 0.22 L0 1 L-0.22 0.22 L-1 0 L-0.22 -0.22Z"
    fill={color} stroke={T} strokeWidth={4 / r} strokeLinejoin="round" />
);

const FLORES = Array.from({ length: 46 }).map((_, i) => {
  const x = i < 7 ? 760 + i * 70 + azar(i + 900) * 20 : azar(i) * 2200 - 140;
  const y = i < 7 ? 880 + azar(i + 77) * 70 : 845 + azar(i + 50) * 220;
  return { x, y, color: ARCOIRIS[i % 6], s: 0.8 + azar(i + 3) * 0.6, delay: LA + 2 + Math.abs(x - 960) / 45 };
});

const Mundo: React.FC<{ f: number; sat: number; bajada: number; subida: number; elev: number }> = ({ f, sat, bajada, subida, elev }) => {
  const antes = f < LA;
  const anticip = antes ? tw(f, [82, 94], [0, 1]) : 0;
  let sy = 1 - 0.14 * anticip, sx = 1 + 0.09 * anticip, salto = 0;
  if (f >= LA && f < LA + 16) {
    salto = -110 * Math.sin((Math.PI * (f - LA)) / 16);
    sy = 1.1; sx = 0.92;
  } else if (f >= LA + 16 && f < LA + 24) {
    const p = Math.sin((Math.PI * (f - LA - 16)) / 8);
    sy = 1 - 0.12 * p; sx = 1 + 0.08 * p;
  }
  const orejas = antes ? 0.3 : tw(f, [LA + 2, LA + 14], [0.3, 1], easeOutBack);
  const boca = antes ? "linea" : f < LA + 24 ? "o" : "abierta";

  const inflar = antes ? tw(f, [10, 90], [1, 1.35]) * (1 + Math.sin(f / 3) * 0.03 * tw(f, [40, 90], [0, 1])) : tw(f, [LA, LA + 6], [1.45, 0], easeIn);
  const brilloNube = antes ? tw(f, [20, 92], [0, 1]) : 0;
  const nubeRosa = tw(f, [140, 158], [0, 1], easeOutBack);
  const bobeo = Math.sin(f / 18) * 8 * tw(f, [200, 240], [0, 1]);
  const crecerArco = tw(f, [LA, LA + 26], [0, 1], easeOutBack);

  return (
    <g>
      <g style={{ filter: `saturate(${sat})` }} transform={`translate(0 ${bajada})`}>
        <rect x={-1200} y={-3200} width={4400} height={4400} fill="url(#cielo1v2)" />
        {[0, 1, 2, 3].map((i) => (
          <Nube key={i} x={((i * 610 + f * (0.5 + i * 0.15)) % 2500) - 300} y={140 + (i % 2) * 120} s={0.8 + (i % 3) * 0.25}
            color="#FFFFFF" tinta={T} semilla={i + 3} />
        ))}
        {f >= LA && (
          <g>
            {ARCOIRIS.map((c, i) => {
              const r = (660 - i * 38) * crecerArco;
              return <path key={i} d={`M${960 - r} 800 A${r} ${r} 0 0 1 ${960 + r} 800`} fill="none" stroke={c} strokeWidth={40} />;
            })}
            {[680, 680 - 6 * 38 + 18].map((r0, i) => {
              const r = r0 * crecerArco;
              return <path key={i} d={`M${960 - r} 800 A${r} ${r} 0 0 1 ${960 + r} 800`} fill="none" stroke={T} strokeWidth={6} />;
            })}
          </g>
        )}
        <path d="M-700 1500 L-700 760 Q 200 640 900 735 Q 1500 660 2600 760 L2600 1500Z" fill="#B5EBC0" stroke={T} strokeWidth={6} />
        <path d="M-700 1500 L-700 830 Q 400 760 960 790 Q 1500 815 2600 770 L2600 1500Z" fill="#7FD98A" stroke={T} strokeWidth={6} />
        <Roca />
        {/* pasto: rayitas */}
        {Array.from({ length: 40 }).map((_, i) => {
          const x = azar(i + 700) * 2000 - 40, y = 860 + azar(i + 710) * 200;
          return <path key={i} d={`M${x} ${y} l-6 -16 M${x + 10} ${y} l2 -18 M${x + 20} ${y} l8 -14`} stroke="#3F9C55" strokeWidth={4} strokeLinecap="round" />;
        })}
        {FLORES.slice(0, 7).map((fl, i) => {
          const temblor = tw(f, [30, 95], [0, 10]) * Math.sin(f * 1.7 + i) * (antes ? 1 : 0);
          return (
            <g key={i} transform={`translate(${fl.x} ${fl.y}) rotate(${temblor})`}>
              <path d={abierta([[0, 0], [3, -18], [0, -34]])} stroke={T} strokeWidth={5} fill="none" strokeLinecap="round" />
              <Mancha d={blob(-12, -32, 11, 6, i + 80, 0.15)} fill="#7FD98A" tinta={T} sw={4} />
              <Mancha d={blob(12, -32, 11, 6, i + 90, 0.15)} fill="#7FD98A" tinta={T} sw={4} />
            </g>
          );
        })}
        {!antes && FLORES.map((fl, i) => {
          const e = tw(f, [fl.delay, fl.delay + 12], [0, 1], easeOutBack);
          if (e <= 0) return null;
          const vaiven = Math.sin(f / 12 + i) * 6;
          return (
            <g key={i} transform={`translate(${fl.x} ${fl.y}) rotate(${vaiven}) scale(${fl.s * e})`}>
              <path d={abierta([[0, 0], [4, -24], [0, -44]])} stroke={T} strokeWidth={5} fill="none" strokeLinecap="round" />
              {[0, 1, 2, 3, 4].map((k) => {
                const a = (k / 5) * Math.PI * 2 + i;
                return <Mancha key={k} d={blob(Math.cos(a) * 15, -52 + Math.sin(a) * 15, 13, 12, i * 5 + k, 0.15, 7)} fill={fl.color} tinta={T} sw={4} />;
              })}
              <Mancha d={blob(0, -52, 9, 9, i + 400, 0.2, 6)} fill={i % 2 ? "#FFE66B" : T} tinta={T} sw={4} />
            </g>
          );
        })}
      </g>

      {/* nubes que pasan hacia abajo al elevarse (detrás de los personajes) */}
      {elev > 0 && Array.from({ length: 6 }).map((_, i) => {
        const y = -400 + (((f - 165) * (9 + (i % 3) * 3) + i * 380) % 2000);
        return <Nube key={i} x={azar(i + 500) * 1920} y={y} s={0.7 + azar(i) * 0.6} color="#FFFFFF" tinta={T} semilla={i + 20} />;
      })}

      <g transform={`translate(0 ${-subida + bobeo})`}>
        {/* lluvia: rayitas */}
        {antes && Array.from({ length: 8 }).map((_, i) => {
          const p = ((f + i * 9) % 26) / 26;
          const x = NUBE[0] - 80 + i * 22, y = NUBE[1] + 60 + p * 210;
          return <line key={i} x1={x} y1={y} x2={x - 3} y2={y + 18} stroke={T} strokeWidth={5} strokeLinecap="round" opacity={1 - p * 0.6} />;
        })}
        <Copito f={f} x={COPITO_X} y={SUELO + salto} sx={sx} sy={sy} orejas={orejas} boca={boca} sat={sat} brazoDer={[130, -66]}
          mira={antes ? (f < 50 ? [0.2, -0.8] : [0.7, 0.2]) : f < LA + 40 ? [0, -0.6] : [0.7, 0]} />
        <Pio f={f} x={PIO_X} y={SUELO + salto * 0.9} sx={sx} sy={sy} alaIzq={[-130, -66]} picoAbierto={!antes && f < LA + 30}
          mira={antes ? [-0.6, -0.6] : [-0.7, 0]} />
        {inflar > 0 && (
          <g style={{ filter: `saturate(${sat})` }}>
            <Nube x={NUBE[0]} y={NUBE[1]} s={inflar} sx={1 + 0.1 * anticip} sy={1 - 0.15 * anticip} color="#9A9EA6" tinta={T} semilla={9} />
            <circle cx={NUBE[0]} cy={NUBE[1]} r={75 * inflar} fill="url(#brillo1v2)" opacity={brilloNube} />
          </g>
        )}
        {nubeRosa > 0 && (
          <g transform={`translate(960 ${SUELO + 125}) scale(${nubeRosa}) translate(-960 ${-SUELO - 110})`}>
            <Nube x={960} y={SUELO + 125} s={2.1} sx={1.3} sy={1.15} color="#F7A8C8" tinta={T} semilla={14} />
          </g>
        )}
      </g>
    </g>
  );
};

export const Guion1LagrimasV2: React.FC = () => {
  const frame = useCurrentFrame();
  const f = escalonar(frame, 2);
  const antes = f < LA;

  const zoom = antes ? tw(f, [0, LA], [1, 1.16]) : tw(f, [LA, LA + 22], [1.16, 1], easeOut);
  const amp = antes ? 0 : tw(f, [LA, LA + 14], [14, 0]);
  const dx = amp * Math.sin(f * 2.3), dy = amp * Math.cos(f * 3.1);
  const elev = tw(f, [165, 265], [0, 1]);
  const bajada = 1300 * elev, subida = 300 * elev;
  const onda = tw(f, [LA, LA + 28], [0, 2400], easeIn);
  const camara = `translate(${960 + dx} ${640 + dy}) scale(${zoom}) translate(-960 -640)`;

  return (
    <AbsoluteFill style={{ background: "#E9FFF8" }}>
      <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
        <defs>
          <DefsRudo frame={frame} />
          <linearGradient id="cielo1v2" gradientUnits="userSpaceOnUse" x1={0} y1={-1800} x2={0} y2={800}>
            <stop offset="0" stopColor="#5FD3EA" />
            <stop offset="0.6" stopColor="#9BE8F2" />
            <stop offset="1" stopColor="#F2FFF9" />
          </linearGradient>
          <radialGradient id="brillo1v2">
            <stop offset="0" stopColor="#FFF3A0" stopOpacity={1} />
            <stop offset="1" stopColor="#FFF3A0" stopOpacity={0} />
          </radialGradient>
          <clipPath id="onda1v2"><circle cx={NUBE[0]} cy={NUBE[1]} r={onda} /></clipPath>
        </defs>

        <g filter="url(#hervir)">
          <g transform={camara}>
            {f < LA + 28 && <Mundo f={f} sat={0.5} bajada={bajada} subida={subida} elev={elev} />}
            {!antes && (
              <g clipPath={f < LA + 28 ? "url(#onda1v2)" : undefined}>
                <Mundo f={f} sat={1} bajada={bajada} subida={subida} elev={elev} />
              </g>
            )}

            {antes && Array.from({ length: 14 }).map((_, i) => {
              const ini = 15 + azar(i + 40) * 55;
              if (f < ini) return null;
              const a = azar(i + 7) * Math.PI * 2, d = 380 + azar(i + 9) * 350;
              const p = tw(f, [ini, LA], [0, 1], easeIn);
              return <Chispa key={i} x={NUBE[0] + Math.cos(a) * d * (1 - p)} y={NUBE[1] + Math.sin(a) * d * (1 - p)} r={14} color="#FFF3A0" rot={f * 4} />;
            })}

            {!antes && f < LA + 50 && Array.from({ length: 34 }).map((_, i) => {
              const a = (i / 34) * Math.PI * 2 + azar(i) * 0.3;
              const d = tw(f, [LA, LA + 32], [0, 380 + azar(i + 5) * 420], easeOut);
              const op = f < LA + 40 ? 1 : 0;
              const x = NUBE[0] + Math.cos(a) * d, y = NUBE[1] + Math.sin(a) * d;
              return i % 3 === 0
                ? <Corazon key={i} x={x} y={y} r={22} color={ARCOIRIS[i % 6]} tinta={T} op={op} rot={a * 20} />
                : <Chispa key={i} x={x} y={y} r={18} color={ARCOIRIS[i % 6]} rot={f * 5} op={op} />;
            })}

            {f > LA + 10 && Array.from({ length: 16 }).map((_, i) => {
              const ini = LA + 10 + i * 9;
              const p = (f - ini) / 120;
              if (p < 0 || p > 1) return null;
              const x = azar(i + 300) * 1920 + Math.sin(f / 14 + i) * 30;
              return <Corazon key={i} x={x} y={1150 - p * 1300} r={20 + azar(i) * 12} color={ARCOIRIS[(i + 2) % 6]} tinta={T} rot={Math.sin(f / 10 + i) * 15} />;
            })}
          </g>
        </g>

        <TexturaPapel />
        {!antes && f < LA + 4 && <rect x={0} y={0} width={1920} height={1080} fill="#FFFFFF" opacity={f < LA + 2 ? 0.9 : 0.4} />}
      </svg>
    </AbsoluteFill>
  );
};
