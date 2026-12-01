import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/GochiHand";
import { azar, easeIn, easeInOut, easeOut, easeOutBack, tw, type P2 } from "../../comun/anim";
import { Corazon } from "../../comun/formas";
import { Lienzo } from "../../comun/Lienzo";
import { abierta, blob, Mancha } from "../../comun/rudo";
import { fr, pulso, T } from "../../comun/tiempos";
import { ARCOIRIS, TINTA as TI } from "./colores";
import { Copito } from "./Copito";
import { Guion1LagrimasV2 } from "./Escena5Lagrimas";
import { Nube } from "./Nube";
import { Pio } from "./Pio";
import {
  BROTES, Brotes, Confeti, DefsG1, Flor, Garabato, Goma, Lluvia, MarDeNubes, Paisaje, Paraguas, Regadera, Roca, ROCA, satMundo, Sol,
} from "./piezas";

const { fontFamily: letraTitulo } = loadFont();

const Camara: React.FC<{ z?: number; cx?: number; cy?: number; dx?: number; dy?: number; children: React.ReactNode }> = ({ z = 1, cx = 960, cy = 540, dx = 0, dy = 0, children }) => (
  <g transform={`translate(${cx + dx} ${cy + dy}) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g>
);

const lerp2 = (a: P2, b: P2, p: number): P2 => [a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p];
const NUBE_Y = 330;
const COP_SENTADO_Y = 760;
const brincos = (t: number, a: number, b: number, n: number, h = 60) => (t < a || t > b ? 0 : -Math.abs(Math.sin(((t - a) / (b - a)) * n * Math.PI)) * h);

/* ───────────── Escena 0: intro ───────────── */
const E0: React.FC = () => (
  <Lienzo fondo="#E9FFF8" desde={T.intro} defs={<DefsG1 />}>
    {(t) => {
      const camina = tw(t, [0, 2.8], [0, 1], easeInOut);
      const sentado = t > 3.0;
      const cx = 250 + (ROCA[0] - 250) * camina;
      const cy = sentado ? COP_SENTADO_Y : 800 - Math.abs(Math.sin(t * Math.PI * 2.4)) * 10 * (t < 2.8 ? 1 : 0);
      const asoma = tw(t, [3.5, 4.1], [0, 1], easeOutBack);
      return (
        <Camara z={tw(t, [0, 4.4], [1, 1.06])} cx={800} cy={640}>
          <Paisaje t={t} sat={0} />
          <g>
            <Pio f={t * 30} x={1420} y={790 + (1 - asoma) * 330} mira={[-0.9, 0.2]} />
            <path d="M1250 1500 L1250 812 Q 1500 815 2600 770 L2600 1500Z" fill="#7FD98A" style={{ filter: "saturate(0)" }} />
          </g>
          <Roca />
          <Copito f={t * 30} x={cx} y={cy} orejas={0} boca="triste" sat={0} sentado={sentado} lagrimas={sentado} mira={[0.1, 0.8]}
            rot={t < 2.8 ? Math.sin(t * Math.PI * 2.4) * 3 : 0} brazoIzq={sentado ? [-30, -20] : [-62, -30]} brazoDer={sentado ? [30, -20] : [62, -30]} />
          <g style={{ filter: "saturate(0)" }}>
            <Nube x={cx} y={NUBE_Y} s={0.9} color="#9A9EA6" tinta={TI} semilla={9} />
            <Lluvia t={t} x={cx} y={NUBE_Y} />
          </g>
        </Camara>
      );
    }}
  </Lienzo>
);

/* ───────────── Escena 1: "Borra de mí / lo malo" ───────────── */
const GARABATOS: P2[] = [[560, 560], [600, 690], [830, 530], [860, 650], [520, 790], [840, 770]];
const E1: React.FC = () => (
  <Lienzo fondo="#E9FFF8" desde={T.borra1} defs={<DefsG1 />}>
    {(t) => {
      const sat = satMundo(t);
      const llega = tw(t, [4.4, 6.6], [0, 1], easeInOut);
      const pioX = 1500 + (900 - 1500) * llega;
      const pioY = 800 + brincos(t, 4.4, 6.6, 4);
      const gomaS = t < 15.3 ? tw(t, [6.8, 7.4], [0, 1], easeOutBack) : tw(t, [15.3, 15.8], [1, 0], easeIn);
      // la goma visita cada garabato
      const k = Math.max(0, Math.min(5, Math.floor((t - 8.0) / 1.2)));
      const enVentana = (t - 8.0 - k * 1.2) / 1.2;
      const reposo: P2 = [pioX - 120, 660];
      const objetivo = GARABATOS[k];
      const anterior = k === 0 ? reposo : GARABATOS[k - 1];
      let goma: P2 = t < 8 ? reposo : lerp2(anterior, objetivo, tw(enVentana, [0, 0.25], [0, 1], easeInOut));
      if (t >= 8 && t < 15.2) goma = [goma[0] + Math.sin(t * 40) * 22 * (enVentana > 0.25 ? 1 : 0), goma[1]];
      if (t >= 15.2) goma = lerp2(GARABATOS[5], reposo, tw(t, [15.2, 15.6], [0, 1]));
      const borrado = (i: number) => (t < 8 ? 0 : tw(t, [8.0 + i * 1.2 + 0.3, 8.0 + i * 1.2 + 1.1], [0, 1]));
      const orejas = tw(t, [14, 15.2], [0, 0.22], easeOutBack);

      return (
        <Camara z={1.2} cx={800} cy={640}>
          <Paisaje t={t} sat={sat} />
          <Roca />
          {GARABATOS.map(([x, y], i) => (
            <Garabato key={i} x={x} y={y + Math.sin(t * 2 + i) * 10} s={1.1} semilla={i * 3 + 1} borrado={borrado(i)} />
          ))}
          {/* migajas de goma */}
          {GARABATOS.map(([x, y], i) => {
            const p = (t - (8.0 + i * 1.2 + 0.4)) / 1.4;
            if (p < 0 || p > 1) return null;
            return Array.from({ length: 6 }).map((_, j) => (
              <path key={i + "-" + j} d={blob(x - 30 + j * 12, y + 20 + p * 120 + azar(j) * 20, 5, 4, j + i * 7, 0.2, 5)} fill={j % 2 ? "#FF9EC0" : "#8D8890"} opacity={1 - p} />
            ));
          })}
          <Copito f={t * 30} x={ROCA[0]} y={COP_SENTADO_Y} orejas={orejas} boca="triste" sat={sat} sentado lagrimas={t < 13}
            mira={t < 7 ? [0.1, 0.8] : [0.8, 0.1]} brazoIzq={[-30, -20]} brazoDer={[30, -20]} />
          <Pio f={t * 30} x={pioX} y={pioY} sy={pioY < 799 ? 1.08 : 1} sx={pioY < 799 ? 0.94 : 1}
            alaIzq={gomaS > 0 ? [goma[0] - pioX + 40, goma[1] - pioY - 20] : [-92, -70]} mira={gomaS > 0 ? [-0.8, -0.3] : [-0.9, 0.1]} />
          {gomaS > 0 && <Goma x={goma[0]} y={goma[1]} s={gomaS} rot={-12 + Math.sin(t * 40) * 6} />}
          <g style={{ filter: `saturate(${sat})` }}>
            <Nube x={ROCA[0]} y={NUBE_Y} s={0.9} color="#9A9EA6" tinta={TI} semilla={9} />
            <Lluvia t={t} x={ROCA[0]} y={NUBE_Y} />
          </g>
        </Camara>
      );
    }}
  </Lienzo>
);

/* ───────────── Escena 2: "Cuida de mí / despacio" ───────────── */
const E2: React.FC = () => (
  <Lienzo fondo="#E9FFF8" desde={T.cuida1} defs={<DefsG1 />}>
    {(t) => {
      const sat = satMundo(t);
      const abre = tw(t, [16.6, 17.6], [0, 1], easeOutBack);
      const camina = tw(t, [17.8, 19.6], [0, 1], easeInOut);
      const pioX = 900 + (845 - 900) * camina;
      const sentadoPio = t > 19.6;
      const pioY = sentadoPio ? 795 : 800;
      const paraguas: P2 = [pioX - 75, 545];
      const apoya = tw(t, [22.0, 24.0], [0, 14], easeInOut);
      const rubor = tw(t, [22.5, 27.0], [0, 0.9]);
      return (
        <Camara z={tw(t, [16.4, 28], [1.3, 1.4])} cx={780} cy={620}>
          <Paisaje t={t} sat={sat} />
          <Roca />
          <Copito f={t * 30} x={ROCA[0]} y={COP_SENTADO_Y} orejas={0.22} boca={t > 24 ? "linea" : "triste"} sat={sat} sentado lagrimas={t < 20}
            cabeza={apoya} rubor={rubor} mira={t < 18 ? [0.8, -0.2] : [0.7, 0.3]} brazoIzq={[-30, -20]} brazoDer={[30, -20]} />
          <Pio f={t * 30} x={pioX} y={pioY} sentado={sentadoPio} alaIzq={[paraguas[0] - pioX, paraguas[1] + 128 - pioY]} mira={[-0.8, -0.1]} />
          <Paraguas x={paraguas[0]} y={paraguas[1]} s={0.85} rot={-6} abierto={abre} />
          <g style={{ filter: `saturate(${sat})` }}>
            <Nube x={ROCA[0]} y={NUBE_Y} s={0.9} color="#9A9EA6" tinta={TI} semilla={9} />
            <Lluvia t={t} x={ROCA[0]} y={NUBE_Y} hasta={abre > 0.6 ? 430 : 1080} />
          </g>
        </Camara>
      );
    }}
  </Lienzo>
);

/* ───────────── Escena 3: "Siembra por mí / este llanto" ───────────── */
const E3: React.FC = () => (
  <Lienzo fondo="#E9FFF8" desde={T.siembra1} defs={<DefsG1 />}>
    {(t) => {
      const sat = satMundo(t);
      const sube = tw(t, [28.0, 28.8], [0, 1], easeOutBack);
      const riega = tw(t, [33.7, 39.6], [0, 1], easeInOut);
      const enRiego = t > 33.7;
      const lata: P2 = enRiego ? [720 + (1150 - 720) * riega, 470 + (760 - 470) * tw(t, [33.7, 34.5], [0, 1])] : [720, 470 + (1 - sube) * 300];
      const inclina = enRiego ? tw(t, [34.0, 34.6], [0, 32]) : 0;
      const pioX = enRiego ? lata[0] + 140 : 880;
      const brotes = tw(t, [34.6, 39.6], [0, 7]);
      const asombro = tw(t, [34.5, 36], [0, 1]);
      return (
        <Camara z={1.2} cx={820} cy={640}>
          <Paisaje t={t} sat={sat} brotes={brotes} />
          <Roca />
          {/* chorrito de la regadera */}
          {enRiego && t > 34.4 && Array.from({ length: 6 }).map((_, i) => {
            const p = ((t * 30 + i * 5) % 30) / 30;
            const bx = lata[0] + 118, by = lata[1] + 10;
            return <line key={i} x1={bx + p * 40} y1={by + p * 120} x2={bx + p * 40 - 2} y2={by + p * 120 + 16} stroke="#5FA8E0" strokeWidth={5} strokeLinecap="round" />;
          })}
          <Copito f={t * 30} x={ROCA[0]} y={COP_SENTADO_Y} orejas={0.22 + 0.1 * asombro} boca={asombro > 0.5 ? "o" : "linea"} sat={sat} sentado
            rot={6 * asombro} cabeza={8 * asombro} rubor={0.6} mira={enRiego ? [0.7, 0.8] : [0.2, -0.9]} brazoIzq={[-30, -20]} brazoDer={[30, -20]} />
          <Pio f={t * 30} x={pioX} y={800} alaIzq={[lata[0] + 30 - pioX, lata[1] - 50 - 800]} mira={enRiego ? [-0.5, 0.7] : [-0.6, -0.8]} />
          <Regadera x={lata[0]} y={lata[1]} rot={inclina} s={0.8} />
          <g style={{ filter: `saturate(${sat})` }}>
            <Nube x={ROCA[0]} y={NUBE_Y} s={0.9} color="#9A9EA6" tinta={TI} semilla={9} />
            <Lluvia t={t} x={ROCA[0]} y={NUBE_Y} hasta={enRiego ? 1080 : 420} />
          </g>
          {/* cada gota que entra en la regadera brilla */}
          {!enRiego && t > 28.8 && (Math.floor(t * 30) % 9 < 3) && (
            <path transform={`translate(${720 + (Math.floor(t * 3) % 3) * 20 - 20} 425) scale(14)`} d="M0 -1 L0.25 -0.25 L1 0 L0.25 0.25 L0 1 L-0.25 0.25 L-1 0 L-0.25 -0.25Z"
              fill="#FFF3A0" stroke={TI} strokeWidth={4 / 14} />
          )}
        </Camara>
      );
    }}
  </Lienzo>
);

/* ───────────── Escena 4: "Para por fin / ser algo" (empieza el crescendo) ───────────── */
const E4: React.FC = () => (
  <Lienzo fondo="#E9FFF8" desde={T.para1} defs={<DefsG1 />}>
    {(t) => {
      const levanta = t > 40.9;
      const camina = tw(t, [41.4, 43.6], [0, 1], easeInOut);
      const copX = ROCA[0] + (830 - ROCA[0]) * camina;
      const pioX = 1290 + (1090 - 1290) * camina;
      const paso = t > 41.4 && t < 43.6 ? -Math.abs(Math.sin(t * Math.PI * 2.6)) * 8 : 0;
      const manos = tw(t, [43.6, 44.6], [0, 1], easeOutBack);
      const nube = lerp2([ROCA[0], NUBE_Y], [830, 450], tw(t, [41.4, 44.2], [0, 1], easeInOut));
      const arriba = t > 46.0;
      return (
        <Camara z={tw(t, [40.4, 49.15], [1.12, 1.0])} cx={960} cy={640}>
          <Paisaje t={t} sat={0.5} brotes={7} temblor={tw(t, [46, 49.15], [0, 2])} />
          <Roca />
          <Copito f={t * 30} x={copX} y={(levanta ? 800 : COP_SENTADO_Y) + paso} orejas={0.3} boca="linea" sat={0.5} sentado={!levanta}
            brazoDer={lerp2([62, -40], [130, -66], manos)} mira={arriba ? [0.2, -0.8] : [0.8, 0.1]} />
          <Pio f={t * 30} x={pioX} y={800 + paso} alaIzq={lerp2([-92, -70], [-130, -66], manos)} mira={arriba ? [-0.6, -0.6] : [-0.8, 0.1]} />
          <g style={{ filter: "saturate(0.5)" }}>
            <Nube x={nube[0]} y={nube[1]} s={0.9 + 0.1 * tw(t, [41.4, 44.2], [0, 1])} color="#9A9EA6" tinta={TI} semilla={9} />
            <Lluvia t={t} x={nube[0]} y={nube[1]} />
          </g>
        </Camara>
      );
    }}
  </Lienzo>
);

/* ───────────── Grupo: nube rosada con los dos encima ───────────── */
const Pareja: React.FC<{
  t: number; x?: number; y?: number; s?: number;
  copito?: Partial<React.ComponentProps<typeof Copito>>; pio?: Partial<React.ComponentProps<typeof Pio>>; nube?: boolean;
}> = ({ t, x = 960, y = 925, s = 1, copito = {}, pio = {}, nube = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) translate(-960 -925)`}>
    <Copito f={t * 30} x={830} y={800} orejas={1} boca="abierta" brazoDer={[130, -66]} mira={[0.7, 0]} {...copito} />
    <Pio f={t * 30} x={1090} y={800} alaIzq={[-130, -66]} mira={[-0.7, 0]} {...pio} />
    {nube && <Nube x={960} y={925} s={2.1} sx={1.3} sy={1.15} color="#F7A8C8" tinta={TI} semilla={14} />}
  </g>
);

/* ───────────── Escena 6: interludio, atardecer sobre un mar de nubes ───────────── */
const E6: React.FC = () => (
  <Lienzo fondo="#F7A8C8" desde={T.interludio} defs={<DefsG1 />}>
    {(t) => {
      const mirarse = t > 64 && t < 72.5;
      const risa = t > 67.5 && t < 72;
      const sacude = risa ? Math.abs(Math.sin(t * 18)) * 0.06 : 0;
      const bob = Math.sin(t * 0.9) * 12;
      return (
        <Camara z={tw(t, [59.15, 76.4], [0.95, 1.08])} cx={960} cy={560} dx={tw(t, [59.15, 76.4], [40, -40])}>
          <rect x={-200} y={-200} width={2320} height={1480} fill="url(#atardecer)" />
          <Mancha d={blob(1480, 860, 260, 250, 808, 0.03, 13)} fill="#FFC86B" tinta={TI} />
          {Array.from({ length: 4 }).map((_, i) => {
            const x = ((t * 40 + i * 520) % 2300) - 200, y = 200 + i * 70 + Math.sin(t + i) * 15;
            const ala = Math.sin(t * 8 + i) * 10;
            return <path key={i} d={`M${x - 22} ${y + ala} Q${x - 10} ${y - 10} ${x} ${y} Q${x + 10} ${y - 10} ${x + 22} ${y + ala}`} fill="none" stroke={TI} strokeWidth={5} strokeLinecap="round" />;
          })}
          <MarDeNubes t={t} y={880} />
          <Pareja t={t} y={760 + bob} s={0.85}
            copito={{ feliz: risa, boca: risa ? "abierta" : "linea", rubor: risa ? 0.7 : 0.3, sy: 1 - sacude, mira: mirarse ? [0.9, 0] : [0.2, 0.6] }}
            pio={{ feliz: risa, picoAbierto: risa, rubor: risa ? 0.7 : 0, sy: 1 - sacude, mira: mirarse ? [-0.9, 0] : [-0.2, 0.6] }} />
          {Array.from({ length: 8 }).map((_, i) => {
            const p = ((t - 59.15 + i * 2.1) % 9) / 9;
            return <Corazon key={i} x={300 + azar(i) * 1300 + Math.sin(t + i) * 30} y={950 - p * 900} r={18} color={ARCOIRIS[i % 6]} tinta={TI} rot={Math.sin(t * 2 + i) * 15} />;
          })}
        </Camara>
      );
    }}
  </Lienzo>
);

/* ───────────── Escena 7a: "Borra de mí" (2.ª): Copito sopla la última nube gris ───────────── */
const NubeGris2: P2 = [1560, 380];
const E7a: React.FC = () => (
  <Lienzo fondo="#9BE8F2" desde={T.borra2} defs={<DefsG1 />}>
    {(t) => {
      const inhala = tw(t, [78.5, 80.3], [0, 1]) * (t < 80.3 ? 1 : 0);
      const sopla = t >= 80.3 && t < 83.5;
      const revienta = tw(t, [82.1, 82.5], [0, 1]);
      const tiembla = t > 80.6 && t < 82.1 ? Math.sin(t * 60) * 10 : 0;
      const festeja = t > 83.5;
      const bob = Math.sin(t * 0.9) * 10;
      // boca de Copito en coordenadas de mundo (pareja a escala 1 centrada en 960,925 → y desplazada)
      const yPareja = 860 + bob;
      const boca: P2 = [830 + 20, yPareja - 925 + 800 - 112];
      return (
        <Camara z={1.0}>
          <rect x={-200} y={-200} width={2320} height={1480} fill="url(#cielo1v2)" />
          <Sol t={t} x={1720} y={170} r={70} cara={false} />
          {[0, 1, 2].map((i) => (
            <Nube key={i} x={((i * 700 + t * 20) % 2300) - 200} y={150 + i * 180} s={0.7} color="#FFFFFF" tinta={TI} semilla={i + 40} />
          ))}
          {revienta < 1 && (
            <g transform={`translate(${tiembla} 0)`}>
              <Nube x={NubeGris2[0]} y={NubeGris2[1]} s={0.6 * (1 - revienta)} color="#9A9EA6" tinta={TI} semilla={9} />
              {revienta === 0 && <Lluvia t={t} x={NubeGris2[0]} y={NubeGris2[1] - 30} ancho={90} n={5} />}
            </g>
          )}
          {t > 82.1 && Array.from({ length: 10 }).map((_, i) => {
            const p = tw(t, [82.1, 86], [0, 1], easeOut);
            const a = (i / 10) * Math.PI * 2;
            return <Corazon key={i} x={NubeGris2[0] + Math.cos(a) * 160 * p} y={NubeGris2[1] + Math.sin(a) * 120 * p - p * 120} r={20} color={ARCOIRIS[i % 6]} tinta={TI}
              op={t < 87 ? 1 : 0} rot={Math.sin(t * 3 + i) * 20} />;
          })}
          {/* soplido: rayitas de viento */}
          {sopla && Array.from({ length: 5 }).map((_, i) => {
            const p = ((t * 30 + i * 6) % 30) / 30;
            const x = boca[0] + 60 + p * (NubeGris2[0] - boca[0] - 200), y = boca[1] + (NubeGris2[1] - boca[1]) * p + Math.sin(p * 12 + i) * 18 + (i - 2) * 18;
            return <path key={i} d={`M${x} ${y} q20 -12 40 0 t40 0`} fill="none" stroke={TI} strokeWidth={5} strokeLinecap="round" />;
          })}
          <Pareja t={t} y={yPareja}
            copito={{
              boca: sopla ? "o" : festeja ? "abierta" : "linea", sy: 1 + 0.1 * inhala - (sopla ? 0.04 : 0), sx: 1 - 0.04 * inhala,
              mira: [1, -0.4], feliz: festeja && t > 85, rubor: festeja ? 0.6 : 0, brazoDer: festeja ? [70, -150] : [130, -66], brazoIzq: festeja ? [-70, -150] : undefined,
            }}
            pio={{
              mira: t < 78.5 ? [1, -0.5] : [0.9, -0.4], alaDer: t < 79 ? [160, -170] : festeja ? [70, -170] : undefined,
              alaIzq: festeja ? [-70, -170] : [-130, -66], picoAbierto: festeja, y: 800 + (festeja ? brincos(t, 83.5, 88.4, 7, 50) : 0),
            }} />
        </Camara>
      );
    }}
  </Lienzo>
);

/* ───────────── Escena 7b: "Cuida de mí" (2.ª): Copito le da sombra a Pío ───────────── */
const E7b: React.FC = () => (
  <Lienzo fondo="#9BE8F2" desde={T.cuida2} defs={<DefsG1 />}>
    {(t) => {
      const abre = tw(t, [90.5, 91.6], [0, 1], easeOutBack);
      const rubor = tw(t, [92.0, 95.0], [0, 1]);
      const calor = t < 92;
      const bob = Math.sin(t * 0.9) * 8;
      const yP = 860 + bob;
      const paraguas: P2 = [1080, yP - 925 + 470];
      return (
        <Camara z={1.35} cx={930} cy={560}>
          <rect x={-200} y={-200} width={2320} height={1480} fill="url(#cielo1v2)" />
          <Sol t={t} x={420} y={170} r={100} cara={false} />
          {calor && [0, 1, 2].map((i) => (
            <path key={i} d={`M${1010 + i * 40} ${yP - 380 + Math.sin(t * 6 + i) * 6} q10 -15 0 -30 t0 -30`} fill="none" stroke="#FF8A3D" strokeWidth={5} strokeLinecap="round" />
          ))}
          <Pareja t={t} y={yP}
            copito={{ boca: "linea", mira: [0.8, -0.2], rubor: 0.4, brazoDer: abre > 0 ? [paraguas[0] - 830, paraguas[1] + 128 - 800 - (yP - 925)] : [130, -66] }}
            pio={{
              mira: calor ? [0, -0.6] : [-0.8, -0.3], feliz: t > 93, rubor, picoAbierto: calor,
              alaIzq: calor ? [-60, -120 + Math.sin(t * 25) * 30] : [-110, -80], alaDer: calor ? [90, -60 + Math.sin(t * 25 + 1) * 30] : undefined,
            }} />
          {abre > 0 && <Paraguas x={paraguas[0]} y={paraguas[1]} s={0.85} rot={8} abierto={abre} />}
        </Camara>
      );
    }}
  </Lienzo>
);

/* ───────────── Escena 7c: "Siembra por mí" (2.ª): lanzan semillas → corazón de flores ───────────── */
const CORAZON_FLORES: P2[] = (() => {
  const pts: P2[] = [];
  for (let i = 0; i < 34; i++) {
    const a = (i / 34) * Math.PI * 2;
    pts.push([960 + 17 * 16 * Math.pow(Math.sin(a), 3), 520 - 17 * (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a))]);
  }
  // relleno: cuadrícula dentro del contorno (con un poco de desorden)
  const borde = [...pts];
  const dentro = (x: number, y: number) => {
    let c = false;
    for (let i = 0, j = borde.length - 1; i < borde.length; j = i++) {
      const [xi, yi] = borde[i], [xj, yj] = borde[j];
      if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
    }
    return c;
  };
  let k = 0;
  for (let y = 300; y < 820; y += 62)
    for (let x = 700; x < 1230; x += 62) {
      const px = x + (azar(k + 70) - 0.5) * 24, py = y + (azar(k + 80) - 0.5) * 24;
      k++;
      if (dentro(px, py)) {
        const dist = Math.min(...borde.map(([bx, by]) => Math.hypot(bx - px, by - py)));
        if (dist > 40) pts.push([px, py]);
      }
    }
  return pts;
})();
const E7c: React.FC = () => (
  <Lienzo fondo="#9BE8F2" desde={T.siembra2} defs={<DefsG1 />}>
    {(t) => {
      if (t < T.llanto2) {
        const bob = Math.sin(t * 0.9) * 8;
        const yP = 880 + bob;
        const b = pulso(t, T.la2, 0.75);
        const lanza = b.n % 2 === 0;
        const brazo = Math.sin(b.fase * Math.PI);
        return (
          <Camara z={1.15} cx={960} cy={640}>
            <rect x={-200} y={-200} width={2320} height={1480} fill="url(#cielo1v2)" />
            {[0, 1, 2].map((i) => <Nube key={i} x={((i * 700 + t * 30) % 2300) - 200} y={200 + i * 170} s={0.7} color="#FFFFFF" tinta={TI} semilla={i + 50} />)}
            <Pareja t={t} y={yP}
              copito={{ boca: "abierta", mira: [0.3, 0.9], brazoDer: [130, -66], brazoIzq: lanza ? [-80 - 40 * brazo, -60 - 90 * brazo] : [-62, -30] }}
              pio={{ mira: [-0.3, 0.9], alaIzq: [-130, -66], alaDer: !lanza ? [80 + 40 * brazo, -60 - 90 * brazo] : undefined, picoAbierto: true }} />
            {/* semillas cayendo */}
            {Array.from({ length: 24 }).map((_, i) => {
              const ini = T.siembra2 + i * 0.27;
              const p = (t - ini) / 1.6;
              if (p < 0 || p > 1) return null;
              const izq = Math.floor(i / 2) % 2 === 0;
              const x0 = izq ? 700 : 1220, dir = izq ? -1 : 1;
              return <path key={i} d={blob(x0 + dir * p * (150 + azar(i) * 150), yP - 220 - 200 * p + 900 * p * p, 7, 10, i + 990, 0.15, 6)} fill="#7A4E2D" stroke={TI} strokeWidth={3} />;
            })}
          </Camara>
        );
      }
      // vista desde arriba: las flores forman un corazón
      const z = tw(t, [T.llanto2, 112.4], [1.7, 0.95], easeInOut);
      return (
        <Camara z={z} cx={960} cy={540}>
          <rect x={-600} y={-600} width={3120} height={2280} fill="#7FD98A" />
          {Array.from({ length: 70 }).map((_, i) => {
            const x = azar(i + 1500) * 2400 - 240, y = azar(i + 1600) * 1700 - 300;
            return <path key={i} d={`M${x} ${y} l-6 -14 M${x + 10} ${y} l2 -16 M${x + 20} ${y} l8 -12`} stroke="#3F9C55" strokeWidth={4} strokeLinecap="round" />;
          })}
          <ellipse cx={600 + (t - T.llanto2) * 120} cy={300} rx={260} ry={90} fill="#1E1A1D" opacity={0.12} />
          {CORAZON_FLORES.map(([x, y], i) => {
            const ini = 106.4 + (i < 34 ? i * 0.09 : 3.2 + (i - 34) * 0.045);
            const e = tw(t, [ini, ini + 0.4], [0, 1], easeOutBack);
            if (e <= 0) return null;
            return (
              <g key={i} transform={`translate(${x} ${y}) scale(${e * 1.1}) rotate(${i * 23})`}>
                {[0, 1, 2, 3, 4].map((k) => {
                  const a = (k / 5) * Math.PI * 2;
                  return <Mancha key={k} d={blob(Math.cos(a) * 15, Math.sin(a) * 15, 13, 12, i * 5 + k, 0.15, 7)} fill={ARCOIRIS[i % 6]} tinta={TI} sw={4} />;
                })}
                <Mancha d={blob(0, 0, 9, 9, i + 400, 0.2, 6)} fill="#FFE66B" tinta={TI} sw={4} />
              </g>
            );
          })}
        </Camara>
      );
    }}
  </Lienzo>
);

/* ───────────── Escena 7d: "Para por fin / ser algo / más que" (2.ª): empiezan a marcar el ritmo ───────────── */
const E7d: React.FC = () => (
  <Lienzo fondo="#9BE8F2" desde={T.para2} defs={<DefsG1 />}>
    {(t) => {
      const b = pulso(t, T.la2, 0.75);
      const golpe = Math.sin(b.fase * Math.PI);
      const lado = b.n % 2 === 0 ? 1 : -1;
      const pies = t > T.ser2 ? 1 : 0.3;
      const corte = t > 121.6; // la banda se corta: se agachan juguetones
      const agacha = corte ? tw(t, [121.6, 122.1], [0, 1], easeOut) : 0;
      const tiembla = corte ? Math.sin(t * 50) * 2 * tw(t, [123, 124.4], [0, 1]) : 0;
      const yP = 880 - (corte ? 0 : golpe * 12 * pies);
      return (
        <Camara z={1.2} cx={960} cy={620}>
          <rect x={-200} y={-200} width={2320} height={1480} fill="url(#cielo1v2)" />
          <Sol t={t} x={1640} y={190} r={80} rot={corte ? 0 : lado * golpe * 8} />
          {[0, 1, 2].map((i) => <Nube key={i} x={((i * 700 + t * 30) % 2300) - 200} y={220 + i * 170} s={0.7} color="#FFFFFF" tinta={TI} semilla={i + 60} />)}
          <Pareja t={t} y={yP}
            copito={{
              cabeza: corte ? 0 : lado * golpe * 8, boca: corte ? "linea" : "abierta", feliz: !corte && t > T.ser2,
              sy: 1 - 0.14 * agacha, sx: 1 + 0.08 * agacha, rot: tiembla, mira: corte ? [0.9, -0.2] : [0.6, 0],
            }}
            pio={{
              rot: corte ? -tiembla : -lado * golpe * 6, feliz: !corte && t > T.ser2, picoAbierto: !corte && t > T.ser2,
              sy: 1 - 0.14 * agacha, sx: 1 + 0.08 * agacha, mira: corte ? [-0.9, -0.2] : [-0.6, 0],
            }} />
        </Camara>
      );
    }}
  </Lienzo>
);

/* ───────────── Escena 8: "¡LÁGRIMAS!" (2.ª): el baile ───────────── */
const FLORES_PRADO = Array.from({ length: 34 }).map((_, i) => ({ x: azar(i + 2000) * 2000 - 40, y: 930 + azar(i + 2100) * 150, s: 0.8 + azar(i + 2200) * 0.5 }));
const E8: React.FC = () => (
  <Lienzo fondo="#9BE8F2" desde={T.la2} defs={<DefsG1 />}>
    {(t) => {
      const x = (t - T.la2) / 0.75; // pulsos a medio tiempo
      const b = pulso(t, T.la2, 0.75);
      const seccion = Math.floor((t - T.la2) / 6);
      const fase = b.fase;
      const faseB = (fase + 0.5) % 1;
      const vaiven = Math.sin(Math.PI * x);
      let cop = { dy: 0, dx: 0, rot: 0, sx: 1, sy: 1, bI: [-62, -30] as P2, bD: [130, -66] as P2 };
      let pio = { dy: 0, dx: 0, rot: 0, sx: 1, sy: 1, aI: [-130, -66] as P2, aD: undefined as P2 | undefined };
      const aterriza = (p: number) => (p < 0.15 ? 1 - 0.12 * Math.sin((p / 0.15) * Math.PI) : 1);
      if (seccion === 0) {
        cop = { ...cop, dy: -60 * Math.sin(Math.PI * fase), sy: aterriza(fase), bI: [-70, -190], bD: [70, -190] };
        pio = { ...pio, dy: -60 * Math.sin(Math.PI * faseB), sy: aterriza(faseB), aI: [-70, -190], aD: [70, -190] };
      } else if (seccion === 1) {
        const giro = b.n % 4 === 3 ? Math.cos(2 * Math.PI * fase) : 1;
        cop = { ...cop, dx: 40 * vaiven, dy: -20 * Math.sin(Math.PI * fase), sx: giro, bI: [-90, -100 + 60 * vaiven], bD: [90, -100 - 60 * vaiven] };
        pio = { ...pio, dx: 40 * vaiven, dy: -20 * Math.sin(Math.PI * fase), sx: giro, aI: [-90, -100 - 60 * vaiven], aD: [90, -100 + 60 * vaiven] };
      } else if (seccion === 2) {
        cop = { ...cop, dy: -85 * Math.sin(Math.PI * fase), sy: aterriza(fase), rot: 8 * vaiven, bI: [-60, -200], bD: [60, -200] };
        pio = { ...pio, dy: -85 * Math.sin(Math.PI * fase), sy: aterriza(fase), rot: -8 * vaiven, aI: [-60, -200], aD: [60, -200] };
      } else {
        const arriba = b.n % 2 === 0;
        cop = { ...cop, rot: 10 * vaiven, dy: -15 * Math.sin(Math.PI * fase), bI: arriba ? [-70, -190] : [-90, -20], bD: arriba ? [90, -20] : [70, -190] };
        pio = { ...pio, rot: -10 * vaiven, dy: -15 * Math.sin(Math.PI * fase), aI: arriba ? [-90, -20] : [-70, -190], aD: arriba ? [70, -190] : [90, -20] };
      }
      const estallido = tw(t, [T.la2, T.la2 + 0.9], [0, 1], easeOut);
      return (
        <Camara z={1.12} cx={960} cy={640}>
          <rect x={-200} y={-200} width={2320} height={1480} fill="url(#cielo1v2)" />
          <Sol t={t} x={1620} y={200} r={95} rot={14 * vaiven} feliz={b.n % 2 === 0} />
          <path d="M-200 1300 L-200 900 Q 500 840 960 870 Q 1500 900 2200 850 L2200 1300Z" fill="#7FD98A" stroke={TI} strokeWidth={6} />
          {FLORES_PRADO.map((fl, i) => <Flor key={i} x={fl.x} y={fl.y} s={fl.s} color={ARCOIRIS[i % 6]} i={i} rot={12 * vaiven * (i % 2 ? 1 : -1)} />)}
          <g transform={`translate(0 ${-60 + Math.sin(t * 0.9) * 6})`}>
            <Copito f={t * 30} x={830 + cop.dx} y={800 + cop.dy} sx={cop.sx} sy={cop.sy} rot={cop.rot} orejas={1} boca="abierta" feliz={b.n % 4 < 2}
              brazoIzq={cop.bI} brazoDer={cop.bD} mira={[0.6, -0.2]} rubor={0.5} />
            <Pio f={t * 30} x={1090 + pio.dx} y={800 + pio.dy} sx={pio.sx} sy={pio.sy} rot={pio.rot} alaIzq={pio.aI} alaDer={pio.aD} picoAbierto feliz={b.n % 4 >= 2}
              mira={[-0.6, -0.2]} rubor={0.5} />
            <Nube x={960} y={925} s={2.1} sx={1.3} sy={1.15} color="#F7A8C8" tinta={TI} semilla={14} />
          </g>
          {estallido < 1 && Array.from({ length: 24 }).map((_, i) => {
            const a = (i / 24) * Math.PI * 2;
            const r = 100 + estallido * 700;
            return <path key={i} transform={`translate(${960 + Math.cos(a) * r} ${560 + Math.sin(a) * r * 0.7}) scale(16) rotate(${t * 300})`}
              d="M0 -1 L0.25 -0.25 L1 0 L0.25 0.25 L0 1 L-0.25 0.25 L-1 0 L-0.25 -0.25Z" fill={ARCOIRIS[i % 6]} stroke={TI} strokeWidth={4 / 16} />;
          })}
          <Confeti t={t} desde={T.la2} />
        </Camara>
      );
    }}
  </Lienzo>
);

/* ───────────── Escena 9: final ───────────── */
const E9: React.FC = () => (
  <Lienzo fondo="#9BE8F2" desde={T.final} defs={<DefsG1 />}
    encima={(t) => <rect x={0} y={0} width={1920} height={1080} fill="#FFD1E3" opacity={tw(t, [151.2, 152.8], [0, 1], easeIn)} />}>
    {(t) => {
      const junta = tw(t, [146.0, 147.8], [0, 1], easeInOut);
      const sienta = t > 148.6;
      const z = tw(t, [147.0, 152.5], [1.25, 0.62], easeInOut);
      const titulo = tw(t, [149.4, 150.2], [0, 1], easeOutBack);
      const cy = sienta ? 818 : 800;
      return (
        <g>
          <Camara z={z} cx={960} cy={700}>
            <rect x={-1400} y={-1200} width={4720} height={3600} fill="url(#cielo1v2)" />
            <Sol t={t} x={1560} y={160} r={90} feliz />
            <path d="M-1400 2400 L-1400 1300 Q 300 1180 960 1230 Q 1700 1270 3300 1200 L3300 2400Z" fill="#7FD98A" stroke={TI} strokeWidth={6} />
            {CORAZON_FLORES.slice(0, 34).map(([x, y], i) => (
              <path key={i} d={blob(x, 1280 + (y - 520) * 0.25, 16, 8, i + 3000, 0.2, 6)} fill={ARCOIRIS[i % 6]} stroke={TI} strokeWidth={4} />
            ))}
            {[0, 1, 2, 3].map((i) => <Nube key={i} x={-500 + i * 900 + ((t * 15) % 300)} y={120 + (i % 2) * 220} s={0.8} color="#FFFFFF" tinta={TI} semilla={i + 70} />)}
            <g transform={`translate(0 ${Math.sin(t * 0.7) * 6})`}>
              <Copito f={t * 30} x={830 + 70 * junta} y={cy} orejas={1} boca="linea" feliz={junta > 0.5} rubor={0.7} sentado={sienta}
                cabeza={sienta ? 12 : 6 * junta} brazoDer={junta > 0.5 ? [150, -110] : [62, -40]} brazoIzq={[-62, -30]} />
              <Pio f={t * 30} x={1090 - 80 * junta} y={sienta ? 815 : 800} feliz={junta > 0.5} rubor={0.7} sentado={sienta}
                alaIzq={junta > 0.5 ? [-140, -100] : [-92, -70]} />
              <Nube x={960} y={925} s={2.1} sx={1.3} sy={1.15} color="#F7A8C8" tinta={TI} semilla={14} />
            </g>
          </Camara>
          {titulo > 0 && (
            <text x={960} y={220} textAnchor="middle" fontFamily={letraTitulo} fontSize={170 * titulo} fill="#FFFFFF" stroke={TI} strokeWidth={12}
              paintOrder="stroke fill" strokeLinejoin="round">Borra de mí</text>
          )}
        </g>
      );
    }}
  </Lienzo>
);

/* ───────────── Montaje con la canción ───────────── */
const TRAMOS: [number, number, React.FC][] = [
  [T.intro, T.borra1, E0],
  [T.borra1, T.cuida1, E1],
  [T.cuida1, T.siembra1, E2],
  [T.siembra1, T.para1, E3],
  [T.para1, T.la1 - 3.2, E4],
  [T.la1 - 3.2, T.interludio, Guion1LagrimasV2],
  [T.interludio, T.borra2, E6],
  [T.borra2, T.cuida2, E7a],
  [T.cuida2, T.siembra2, E7b],
  [T.siembra2, T.para2, E7c],
  [T.para2, T.la2, E7d],
  [T.la2, T.final, E8],
  [T.final, T.fin, E9],
];

export const Guion1Completo: React.FC = () => (
  <AbsoluteFill style={{ background: "#E9FFF8" }}>
    <Audio src={staticFile("audio/borrademi.mp3")} />
    {TRAMOS.map(([a, b, Escena], i) => (
      <Sequence key={i} from={fr(a)} durationInFrames={fr(b) - fr(a)}>
        <Escena />
      </Sequence>
    ))}
  </AbsoluteFill>
);

/** Para revisar una escena suelta: se usa con --frame en `remotion still`. */
export const ESCENAS_G1 = TRAMOS;
