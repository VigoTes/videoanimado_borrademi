import { AbsoluteFill, useCurrentFrame } from "remotion";
import { azar, easeIn, easeOut, easeOutBack, tw } from "../comun/anim";
import { Corazon, Destello } from "../comun/formas";
import { Letra } from "../comun/Letra";
import { ARCOIRIS, TINTA as T } from "./colores";
import { Copito } from "./Copito";
import { Nube } from "./Nube";
import { Pio } from "./Pio";

/**
 * Guion 1, escenas 4→5: crescendo "ser algo / más que" y estallido "¡LÁGRIMAS!".
 * LA = frame exacto de la sílaba "LÁ" (cuando haya audio se reemplaza por la marca real).
 */
export const LA = 96;

const NUBE: [number, number] = [830, 455];
const COPITO_X = 830, PIO_X = 1090, SUELO = 800;

const FLORES = Array.from({ length: 52 }).map((_, i) => {
  const x = i < 7 ? 760 + i * 70 + azar(i + 900) * 20 : azar(i) * 2200 - 140;
  const y = i < 7 ? 880 + azar(i + 77) * 70 : 845 + azar(i + 50) * 220;
  return { x, y, color: ARCOIRIS[i % 6], s: 0.8 + azar(i + 3) * 0.5, delay: LA + 2 + Math.abs(x - 960) / 45 };
});

/** El paisaje + personajes, con una saturación dada (se dibuja dos veces durante la onda de color). */
const Mundo: React.FC<{ f: number; sat: number; bajada: number; subida: number; elev: number }> = ({ f, sat, bajada, subida, elev }) => {
  const antes = f < LA;
  // anticipación (squash) y salto en "LÁ"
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
  const boca = antes ? "sonrisa" : f < LA + 24 ? "o" : "omega";

  // nube gris: se infla y brilla, luego estalla
  const inflar = antes ? tw(f, [10, 90], [1, 1.35]) * (1 + Math.sin(f / 3) * 0.02 * tw(f, [40, 90], [0, 1])) : tw(f, [LA, LA + 6], [1.45, 0], easeIn);
  const brilloNube = antes ? tw(f, [20, 92], [0, 1]) : 0;

  // nube de algodón rosada
  const nubeRosa = tw(f, [140, 158], [0, 1], easeOutBack);
  const bobeo = Math.sin(f / 18) * 8 * tw(f, [200, 240], [0, 1]);
  const yGrupo = -subida + bobeo;

  const crecerArco = tw(f, [LA, LA + 26], [0, 1], easeOutBack);

  return (
    <g>
      {/* --- paisaje (desaturado según sat) --- */}
      <g style={{ filter: `saturate(${sat})` }} transform={`translate(0 ${bajada})`}>
        <rect x={-1200} y={-3200} width={4400} height={4400} fill="url(#cielo1)" />
        {[0, 1, 2, 3].map((i) => (
          <Nube key={i} x={((i * 610 + f * (0.5 + i * 0.15)) % 2500) - 300} y={140 + (i % 2) * 120} s={0.9 + (i % 3) * 0.25}
            color="#FFFFFF" sombra="#EAF2FA" tinta="#C9D6E8" op={0.95} />
        ))}
        {f >= LA && (
          <g opacity={tw(f, [LA, LA + 6], [0, 1])}>
            {ARCOIRIS.map((c, i) => {
              const r = (660 - i * 38) * crecerArco;
              return <path key={i} d={`M${960 - r} 800 A${r} ${r} 0 0 1 ${960 + r} 800`} fill="none" stroke={c} strokeWidth={40} />;
            })}
          </g>
        )}
        <path d="M-700 1500 L-700 760 Q 200 640 900 735 Q 1500 660 2600 760 L2600 1500Z" fill="#C6EEC1" />
        <path d="M-700 1500 L-700 830 Q 400 760 960 790 Q 1500 815 2600 770 L2600 1500Z" fill="#A8E6A1" stroke={T} strokeWidth={5} />
        <path d="M-700 1500 L-700 960 Q 400 900 960 930 Q 1500 950 2600 910 L2600 1500Z" fill="#8FD68A" />
        {/* brotes que tiemblan */}
        {FLORES.slice(0, 7).map((fl, i) => {
          const temblor = tw(f, [30, 95], [0, 9]) * Math.sin(f * 1.7 + i) * (antes ? 1 : 0);
          return (
            <g key={i} transform={`translate(${fl.x} ${fl.y}) rotate(${temblor})`}>
              <path d="M0 0 Q2 -18 0 -34" stroke="#6FBF6A" strokeWidth={6} fill="none" strokeLinecap="round" />
              <ellipse cx={-11} cy={-30} rx={11} ry={6} transform="rotate(-25 -11 -30)" fill="#8FD68A" stroke={T} strokeWidth={3} />
              <ellipse cx={11} cy={-30} rx={11} ry={6} transform="rotate(25 11 -30)" fill="#8FD68A" stroke={T} strokeWidth={3} />
            </g>
          );
        })}
        {/* flores en cascada desde el centro */}
        {!antes && FLORES.map((fl, i) => {
          const e = tw(f, [fl.delay, fl.delay + 14], [0, 1], easeOutBack);
          if (e <= 0) return null;
          const vaiven = Math.sin(f / 12 + i) * 6;
          return (
            <g key={i} transform={`translate(${fl.x} ${fl.y}) rotate(${vaiven}) scale(${fl.s * e})`}>
              <path d="M0 0 Q3 -22 0 -42" stroke="#6FBF6A" strokeWidth={6} fill="none" strokeLinecap="round" />
              {[0, 1, 2, 3, 4].map((k) => {
                const a = (k / 5) * Math.PI * 2;
                return <circle key={k} cx={Math.cos(a) * 14} cy={-50 + Math.sin(a) * 14} r={13} fill={fl.color} stroke={T} strokeWidth={3.5} />;
              })}
              <circle cx={0} cy={-50} r={9} fill="#FFE071" stroke={T} strokeWidth={3.5} />
            </g>
          );
        })}
      </g>

      {/* nubes que pasan hacia abajo (sensación de elevarse) */}
          {elev > 0 && Array.from({ length: 6 }).map((_, i) => {
            const y = -400 + ((f - 165) * (9 + (i % 3) * 3) + i * 380) % 2000;
            return <Nube key={i} x={azar(i + 500) * 1920} y={y} s={0.8 + azar(i) * 0.7} color="#FFFFFF" sombra="#FFE4F0" tinta="#E9C6D6" op={0.9 * elev} />;
          })}
      {/* --- personajes y nubes (suben con la nube rosada) --- */}
      <g transform={`translate(0 ${yGrupo})`}>
        {/* lluvia de la nubecita (solo antes del estallido) */}
        {antes && Array.from({ length: 7 }).map((_, i) => {
          const p = ((f + i * 9) % 26) / 26;
          return <ellipse key={i} cx={NUBE[0] - 70 + i * 23} cy={NUBE[1] + 50 + p * 200} rx={4} ry={9} fill="#9FB4CC" opacity={1 - p} style={{ filter: `saturate(${sat})` }} />;
        })}
        <Copito f={f} x={COPITO_X} y={SUELO + salto} sx={sx} sy={sy} orejas={orejas} boca={boca} sat={sat} brazoDer={[130, -66]}
          mejillas={antes ? 0.55 : 0.8} />
        <Pio f={f} x={PIO_X} y={SUELO + salto * 0.9} sx={sx} sy={sy} alaIzq={[-130, -66]} picoAbierto={!antes && f < LA + 30} />
        {inflar > 0 && (
          <g style={{ filter: `saturate(${sat})` }}>
            <Nube x={NUBE[0]} y={NUBE[1]} s={inflar} sx={1 + 0.1 * anticip} sy={1 - 0.15 * anticip} color="#A3A8B0" sombra="#8E939C" tinta={T} />
            <circle cx={NUBE[0]} cy={NUBE[1]} r={70 * inflar} fill="url(#brillo1)" opacity={brilloNube} />
          </g>
        )}
        {nubeRosa > 0 && (
          <g transform={`translate(960 ${SUELO + 110}) scale(${nubeRosa}) translate(-960 ${-SUELO - 110})`}>
            <Nube x={960} y={SUELO + 110} s={2.3} sx={1.3} sy={0.72} color="#FFD1E3" sombra="#F7B5CF" tinta={T} />
          </g>
        )}
      </g>
    </g>
  );
};

export const Guion1Lagrimas: React.FC = () => {
  const f = useCurrentFrame();
  const antes = f < LA;

  // cámara: zoom-in lento antes del estallido, se abre con sacudida al "LÁ"
  const zoom = antes ? tw(f, [0, LA], [1, 1.16]) : tw(f, [LA, LA + 22], [1.16, 1], easeOut);
  const amp = antes ? 0 : tw(f, [LA, LA + 14], [12, 0]);
  const dx = amp * Math.sin(f * 2.3), dy = amp * Math.cos(f * 3.1);
  // elevación: el mundo baja (la cámara sube) y los personajes suben un poco en pantalla
  const elev = tw(f, [165, 265], [0, 1]);
  const bajada = 1300 * elev, subida = 300 * elev;

  // onda de color circular desde la nube
  const onda = tw(f, [LA, LA + 28], [0, 2400], easeIn);
  const camara = `translate(${960 + dx} ${640 + dy}) scale(${zoom}) translate(-960 -640)`;

  return (
    <AbsoluteFill style={{ background: "#FFF1F7" }}>
      <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
        <defs>
          <linearGradient id="cielo1" gradientUnits="userSpaceOnUse" x1={0} y1={-1800} x2={0} y2={800}>
            <stop offset="0" stopColor="#9FD8FF" />
            <stop offset="0.6" stopColor="#BFE6FF" />
            <stop offset="1" stopColor="#FFF1F7" />
          </linearGradient>
          <radialGradient id="brillo1">
            <stop offset="0" stopColor="#FFF6C8" stopOpacity={1} />
            <stop offset="1" stopColor="#FFF6C8" stopOpacity={0} />
          </radialGradient>
          <clipPath id="onda1">
            <circle cx={NUBE[0]} cy={NUBE[1]} r={onda} />
          </clipPath>
        </defs>

        <g transform={camara}>
          {f < LA + 28 && <Mundo f={f} sat={0.5} bajada={bajada} subida={subida} elev={elev} />}
          {!antes && (
            <g clipPath={f < LA + 28 ? "url(#onda1)" : undefined}>
              <Mundo f={f} sat={1} bajada={bajada} subida={subida} elev={elev} />
            </g>
          )}

          {/* destellos que se juntan en la nube antes del estallido */}
          {antes && Array.from({ length: 16 }).map((_, i) => {
            const ini = 15 + azar(i + 40) * 55;
            const a = azar(i + 7) * Math.PI * 2, d = 380 + azar(i + 9) * 350;
            const p = tw(f, [ini, LA], [0, 1], easeIn);
            if (f < ini) return null;
            return (
              <Destello key={i} x={NUBE[0] + Math.cos(a) * d * (1 - p)} y={NUBE[1] + Math.sin(a) * d * (1 - p)}
                r={10 + 6 * Math.sin(f / 3 + i)} color="#FFF6C8" rot={f * 4} op={tw(f, [ini, ini + 8], [0, 1])} />
            );
          })}

          {/* explosión de partículas pastel desde la nube */}
          {!antes && f < LA + 50 && Array.from({ length: 40 }).map((_, i) => {
            const a = (i / 40) * Math.PI * 2 + azar(i) * 0.3;
            const d = tw(f, [LA, LA + 32], [0, 380 + azar(i + 5) * 420], easeOut);
            const op = tw(f, [LA + 28, LA + 48], [1, 0]);
            const x = NUBE[0] + Math.cos(a) * d, y = NUBE[1] + Math.sin(a) * d;
            return i % 3 === 0
              ? <Corazon key={i} x={x} y={y} r={18} color={ARCOIRIS[i % 6]} tinta={T} op={op} rot={a * 20} />
              : <Destello key={i} x={x} y={y} r={16} color={ARCOIRIS[i % 6]} rot={f * 5} op={op} />;
          })}

          {/* corazones y destellos que flotan mientras se elevan */}
          {f > LA + 10 && Array.from({ length: 18 }).map((_, i) => {
            const ini = LA + 10 + i * 9;
            const p = (f - ini) / 120;
            if (p < 0 || p > 1) return null;
            const x = azar(i + 300) * 1920 + Math.sin(f / 14 + i) * 30;
            return <Corazon key={i} x={x} y={1150 - p * 1300} r={16 + azar(i) * 12} color={ARCOIRIS[(i + 2) % 6]} tinta={T}
              op={Math.min(1, (1 - p) * 3)} rot={Math.sin(f / 10 + i) * 15} />;
          })}

        </g>

        {/* flash blanco suave */}
        {!antes && <rect x={0} y={0} width={1920} height={1080} fill="#FFFFFF" opacity={tw(f, [LA, LA + 5], [0.85, 0])} />}
      </svg>

      <Letra texto="ser algo" desde={0} hasta={42} sombra="0 6px 0 #5B4A5E55" borde="#5B4A5E" />
      <Letra texto="más que…" desde={46} hasta={LA - 1} sombra="0 6px 0 #5B4A5E55" borde="#5B4A5E" />
      <Letra texto="¡LÁGRIMAS!" desde={LA} hasta={235} grande color="#FFFFFF" destello="#FFF6C8"
        sombra="0 8px 0 #5B4A5E55, 0 0 40px #FF9EB5" borde="#E37BA6" />
    </AbsoluteFill>
  );
};
