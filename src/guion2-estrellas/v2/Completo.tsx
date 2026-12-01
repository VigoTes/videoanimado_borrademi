import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/GochiHand";
import { azar, easeIn, easeInOut, easeOut, easeOutBack, tw, type P2 } from "../../comun/anim";
import { Lienzo } from "../../comun/Lienzo";
import { blob } from "../../comun/rudo";
import { fr, pulso, T } from "../../comun/tiempos";
import { TINTA as TI } from "./colores";
import { Guion2LagrimasV2 } from "./Escena5Lagrimas";
import { Frasco } from "./Frasco";
import { Lumi } from "./Lumi";
import { Bufanda, Mochi } from "./Mochi";
import {
  CampoEstrellas, Cielo, Colina, Constelacion, DefsG2, Estrella, Fugaz, Humo, luzMochi, LunaCreciente, LunaRedonda, NubeOscura,
} from "./piezas";

const { fontFamily: letraTitulo } = loadFont();

const Camara: React.FC<{ z?: number; cx?: number; cy?: number; dx?: number; dy?: number; children: React.ReactNode }> = ({ z = 1, cx = 960, cy = 540, dx = 0, dy = 0, children }) => (
  <g transform={`translate(${cx + dx} ${cy + dy}) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g>
);
const lerp2 = (a: P2, b: P2, p: number): P2 => [a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p];
const brincos = (t: number, a: number, b: number, n: number, h = 60) => (t < a || t > b ? 0 : -Math.abs(Math.sin(((t - a) / (b - a)) * n * Math.PI)) * h);
const FrascoEsc: React.FC<React.ComponentProps<typeof Frasco> & { s?: number }> = ({ s = 1, ...p }) => (
  <g transform={`translate(${p.x} ${p.y}) scale(${s}) translate(${-p.x} ${-p.y})`}><Frasco {...p} /></g>
);
const Corcho: React.FC<{ x: number; y: number; rot?: number }> = ({ x, y, rot = 0 }) => (
  <path transform={`translate(${x} ${y}) rotate(${rot})`} d={blob(0, 0, 25, 15, 650, 0.12, 8)} fill="#C08A5A" stroke={TI} strokeWidth={6} />
);

const MOCHI_X = 860, LUMI_X = 1100, SUELO = 790;
const LUNA: P2 = [1540, 200];
const mochiLuz = (t: number) => ({ sat: luzMochi(t), bri: 0.7 + 0.3 * luzMochi(t) });

/* ───────────── Escena 0: intro (cielo vacío, luna apagada) ───────────── */
const E0: React.FC = () => (
  <Lienzo fondo="#15173F" desde={T.intro} defs={<DefsG2 />} grano={0.2} papel={0.35}>
    {(t) => {
      const lumiX = 1760 + (1380 - 1760) * tw(t, [2.4, 4.4], [0, 1], easeOut);
      const paso = t > 2.4 ? -Math.abs(Math.sin(t * Math.PI * 2.6)) * 8 : 0;
      return (
        <Camara z={tw(t, [0, 4.4], [1, 1.06])} cx={960} cy={640}>
          <Cielo />
          <LunaRedonda x={LUNA[0]} y={LUNA[1]} luz={0} />
          <Colina t={t} />
          <Mochi f={t * 30} x={MOCHI_X} y={SUELO} animo={0} boca="triste" sat={0} bri={0.7} sentado lagrimas mira={[0, 0.8]} brazoIzq={[-30, -20]} brazoDer={[30, -20]} />
          <Lumi f={t * 30} x={lumiX} y={SUELO + paso} brazoIzq={[-70, -60]} mira={[-0.9, 0.2]} />
          <FrascoEsc f={t * 30} x={lumiX - 75} y={SUELO + paso - 120} brillo={0} rayos={0} corcho={false} s={0.75} />
        </Camara>
      );
    }}
  </Lienzo>
);

/* ───────────── Escena 1: "Borra de mí / lo malo" ───────────── */
const E1: React.FC = () => (
  <Lienzo fondo="#15173F" desde={T.borra1} defs={<DefsG2 />} grano={0.2} papel={0.35}>
    {(t) => {
      const { sat, bri } = mochiLuz(t);
      const camina = tw(t, [4.4, 7.4], [0, 1], easeInOut);
      const lumiX = 1380 + (1060 - 1380) * camina;
      const sentada = t > 7.6;
      const paso = !sentada && t < 7.4 ? -Math.abs(Math.sin(t * Math.PI * 2.4)) * 8 : 0;
      const seca = t > 9 && t < 12.5;
      const mejilla: P2 = [924 - lumiX, 694 - (SUELO + 18) + Math.sin(t * 14) * 12];
      const disuelve = tw(t, [12.5, 14.8], [0, 1]);
      return (
        <Camara z={1.25} cx={960} cy={640}>
          <Cielo />
          <LunaRedonda x={LUNA[0]} y={LUNA[1]} luz={0} />
          <Colina t={t} />
          <FrascoEsc f={t * 30} x={sentada ? 1190 : lumiX - 75} y={sentada ? SUELO - 50 : SUELO + paso - 120} brillo={0} rayos={0} corcho={false} s={0.75} />
          <Mochi f={t * 30} x={MOCHI_X} y={SUELO} animo={tw(t, [13, 15], [0, 0.15])} boca={t > 14 ? "linea" : "triste"} sat={sat} bri={bri} sentado
            lagrimas={t < 12.5} mira={t > 9.5 ? [0.9, 0] : [0, 0.8]} cabeza={tw(t, [14, 15.5], [0, 6])} brazoIzq={[-30, -20]} brazoDer={[30, -20]} />
          <Lumi f={t * 30} x={lumiX} y={SUELO + paso} sentado={sentada} brazoIzq={seca ? mejilla : [-62, -40]} mira={[-0.9, 0.1]} />
          {disuelve < 1 && <NubeOscura x={MOCHI_X} y={470 + Math.sin(t * 2) * 6} s={0.55 * (1 - disuelve * 0.7)} op={1 - disuelve} />}
          <Humo x={MOCHI_X} y={470} p={disuelve} />
        </Camara>
      );
    }}
  </Lienzo>
);

/* ───────────── Escena 2: "Cuida de mí / despacio" (la bufanda) ───────────── */
const E2: React.FC = () => (
  <Lienzo fondo="#15173F" desde={T.cuida1} defs={<DefsG2 />} grano={0.2} papel={0.35}>
    {(t) => {
      const { sat, bri } = mochiLuz(t);
      const viaja = tw(t, [17.6, 19.8], [0, 1], easeInOut);
      const enVuelo = t > 17.6 && t < 19.8;
      const buf = lerp2([1060, 730], [MOCHI_X, 732], viaja);
      const acurruca = tw(t, [22, 24], [0, 1], easeInOut);
      return (
        <Camara z={tw(t, [16.4, 28], [1.35, 1.45])} cx={960} cy={620}>
          <Cielo />
          <LunaRedonda x={LUNA[0]} y={LUNA[1]} luz={0} />
          <Colina t={t} />
          <FrascoEsc f={t * 30} x={1190} y={SUELO - 50} brillo={0} rayos={0} corcho={false} s={0.75} />
          <Mochi f={t * 30} x={MOCHI_X + 30 * acurruca} y={SUELO} animo={0.15} boca="linea" sat={sat} bri={bri} sentado bufanda={t >= 19.8}
            mira={[0.9, -0.1]} cabeza={6 + 10 * acurruca} rot={5 * acurruca} rubor={tw(t, [22.5, 27], [0, 0.9])} brazoIzq={[-30, -20]} brazoDer={[30, -20]} />
          <Lumi f={t * 30} x={1060} y={SUELO} sentado bufanda={t < 17.6} mira={[-0.9, 0.1]} feliz={t > 24}
            brazoIzq={enVuelo ? [buf[0] - 1060 - 60, buf[1] - (SUELO + 18)] : [-62, -40]} brazoDer={enVuelo ? [buf[0] - 1060 + 70, buf[1] - (SUELO + 18)] : [64, -32]} />
          {enVuelo && <Bufanda x={buf[0]} y={buf[1]} rot={Math.sin(t * 6) * 8} />}
        </Camara>
      );
    }}
  </Lienzo>
);

/* ───────────── Escena 3: "Siembra por mí / este llanto" (atrapa las lágrimas en el frasco) ───────────── */
const FRASCO3: P2 = [990, 715];
const LAGRIMAS = Array.from({ length: 12 }).map((_, i) => ({ sale: 29.3 + i * 0.75, ojo: (i % 2 ? [898, 660] : [822, 656]) as P2 }));
const E3: React.FC = () => (
  <Lienzo fondo="#15173F" desde={T.siembra1} defs={<DefsG2 />} grano={0.2} papel={0.35}>
    {(t) => {
      const { sat, bri } = mochiLuz(t);
      const sube = tw(t, [28.0, 28.7], [0, 1], easeOutBack);
      const frasco = lerp2([1190, SUELO - 50], FRASCO3, sube);
      const atrapadas = LAGRIMAS.filter((l) => t > l.sale + 0.8).length;
      const brillo = 0.1 + 0.9 * (atrapadas / LAGRIMAS.length);
      const tapado = t < 28.8 || t > 39.6;
      const pop = tw(t, [28.8, 29.4], [0, 1]);
      const boca = [FRASCO3[0], FRASCO3[1] - 70] as P2;
      return (
        <Camara z={1.3} cx={960} cy={640}>
          <Cielo />
          <LunaRedonda x={LUNA[0]} y={LUNA[1]} luz={0} />
          <Colina t={t} />
          <circle cx={FRASCO3[0]} cy={FRASCO3[1]} r={260 * brillo} fill="url(#glowLagrimaV2)" opacity={0.6} />
          <Mochi f={t * 30} x={MOCHI_X + 30} y={SUELO} animo={0.2 + 0.1 * brillo} boca={brillo > 0.6 ? "o" : "triste"} sat={sat} bri={bri + 0.1 * brillo} sentado
            mira={[0.8, 0.5]} cabeza={10} rubor={0.7} brazoIzq={[-30, -20]} brazoDer={[30, -20]} />
          <Lumi f={t * 30} x={1060} y={SUELO} sentado mira={[-0.6, 0.6]} brazoIzq={[frasco[0] - 1060 + 40, frasco[1] - (SUELO + 18)]} brazoDer={[frasco[0] - 1060 + 46, frasco[1] - (SUELO + 18) + 20]} />
          <FrascoEsc f={t * 30} x={frasco[0]} y={frasco[1]} brillo={brillo} rayos={0} corcho={tapado} s={0.85} />
          {!tapado && pop < 1 && <Corcho x={FRASCO3[0] + 160 * pop} y={FRASCO3[1] - 75 - 160 * pop + 230 * pop * pop} rot={400 * pop} />}
          {!tapado && pop >= 1 && <Corcho x={FRASCO3[0] + 160} y={SUELO + 8} rot={40} />}
          {/* lágrimas que vuelan al frasco */}
          {LAGRIMAS.map((l, i) => {
            const p = (t - l.sale) / 0.8;
            if (p < 0 || p > 1.15) return null;
            if (p > 1) return <Estrella key={i} x={boca[0]} y={boca[1] + 10} r={10} rot={t * 300} />;
            const [x0, y0] = [l.ojo[0] + 30, l.ojo[1]];
            const x = x0 + (boca[0] - x0) * p, y = y0 + (boca[1] - y0) * p - Math.sin(p * Math.PI) * 70;
            return (
              <g key={i}>
                <circle cx={x} cy={y} r={20} fill="url(#glowLagrimaV2)" />
                <path d={blob(x, y, 6, 9, i + 1200, 0.1, 6)} fill="#DFF4FF" stroke={TI} strokeWidth={3} />
              </g>
            );
          })}
        </Camara>
      );
    }}
  </Lienzo>
);

/* ───────────── Escena 4: "Para por fin / ser algo" (empieza el crescendo) ───────────── */
const E4: React.FC = () => (
  <Lienzo fondo="#15173F" desde={T.para1} defs={<DefsG2 />} grano={0.2} papel={0.35}>
    {(t) => {
      const parados = t > 40.9;
      const mueve = tw(t, [41.4, 43.6], [0, 1], easeInOut);
      const lumiX = 1060 + (LUMI_X - 1060) * mueve;
      const mochiX = MOCHI_X + 30 * (1 - mueve);
      const frasco = lerp2(FRASCO3, [980, 690], mueve);
      const toma = tw(t, [43.6, 44.6], [0, 1], easeOutBack);
      const vibra = tw(t, [46, 49.15], [0, 2]) * Math.sin(t * 63);
      return (
        <Camara z={tw(t, [40.4, 49.15], [1.15, 1.0])} cx={980} cy={640}>
          <Cielo />
          <LunaRedonda x={LUNA[0]} y={LUNA[1]} luz={0} />
          <Colina t={t} />
          <circle cx={frasco[0]} cy={frasco[1]} r={260} fill="url(#glowLagrimaV2)" opacity={0.5} />
          <Lumi f={t * 30} x={lumiX} y={SUELO} sentado={!parados} brazoIzq={[-78, -85]} mira={t > 46 ? [-0.6, 0.5] : [-0.8, 0]} />
          <FrascoEsc f={t * 30} x={frasco[0] + vibra} y={frasco[1]} brillo={1} rayos={tw(t, [46, 49.15], [0, 0.3])} corcho s={0.85 + 0.15 * mueve} />
          <Mochi f={t * 30} x={mochiX} y={SUELO} animo={0.25} boca="linea" sat={0.5} bri={0.85} sentado={!parados}
            brazoDer={lerp2([30, -20], [80, -90], toma)} mira={t > 46 ? [0.6, 0.5] : [0.8, 0]} rubor={0.5} />
        </Camara>
      );
    }}
  </Lienzo>
);

/* ───────────── Escena 6: interludio (flotan entre las estrellas) ───────────── */
const E6: React.FC = () => (
  <Lienzo fondo="#15173F" desde={T.interludio} defs={<DefsG2 />} grano={0.2} papel={0.35}>
    {(t) => {
      const risa = t > 67.5 && t < 72;
      const giro = (t - T.interludio) * 16;
      const cx = 960 + Math.sin(t * 0.4) * 80, cy = 560 + Math.cos(t * 0.5) * 40;
      const sacude = risa ? Math.abs(Math.sin(t * 18)) * 0.06 : 0;
      return (
        <Camara z={1.0}>
          <Cielo />
          <g transform={`translate(${-(t - T.interludio) * 12} 0)`}>
            <CampoEstrellas t={t} n={120} ancho={2800} />
          </g>
          <LunaRedonda x={1650} y={230} luz={1} ojos={1} s={0.6} />
          <Fugaz p={(t - 62) / 0.9} x0={1700} y0={-80} />
          <Fugaz p={(t - 70.5) / 0.9} x0={300} y0={-60} dir={-1} />
          <g transform={`translate(${cx} ${cy}) rotate(${giro}) translate(0 120)`}>
            <Mochi f={t * 30} x={-110} y={0} animo={1} boca={risa ? "abierta" : "linea"} feliz={risa} rubor={risa ? 0.8 : 0.4} sy={1 - sacude}
              brazoDer={[110, -70]} mira={risa ? [0.9, 0] : [0.4, -0.5]} />
            <Lumi f={t * 30} x={110} y={0} bocaAbierta={risa} feliz={risa} rubor={risa ? 0.8 : 0.3} sy={1 - sacude}
              brazoIzq={[-110, -70]} mira={risa ? [-0.9, 0] : [-0.4, -0.5]} />
          </g>
        </Camara>
      );
    }}
  </Lienzo>
);

/* ───────────── En la luna creciente: los dos dentro del cuenco ───────────── */
type PropsMochi = Partial<React.ComponentProps<typeof Mochi>>;
type PropsLumi = Partial<React.ComponentProps<typeof Lumi>>;
const EnLaLuna: React.FC<{ t: number; id: string; x?: number; y?: number; R?: number; rot?: number; mochi?: PropsMochi; lumi?: PropsLumi; feliz?: boolean }> = ({
  t, id, x = 960, y = 600, R = 330, rot = 0, mochi = {}, lumi = {}, feliz = true,
}) => (
  <LunaCreciente id={id} x={x} y={y} R={R} rot={rot} feliz={feliz}>
    <g transform={`scale(${R / 330})`}>
      <Mochi f={t * 30} x={-110} y={165} animo={1} boca="linea" mira={[0.6, 0]} {...mochi} />
      <Lumi f={t * 30} x={110} y={165} mira={[-0.6, 0]} {...lumi} />
    </g>
  </LunaCreciente>
);

/* ───────────── Escena 7a: "Borra de mí" (2.ª): sopla la última nube oscura ───────────── */
const NUBE7: P2 = [1560, 270];
const E7a: React.FC = () => (
  <Lienzo fondo="#15173F" desde={T.borra2} defs={<DefsG2 />} grano={0.2} papel={0.35}>
    {(t) => {
      const inhala = t < 80.3 ? tw(t, [78.5, 80.3], [0, 1]) : 0;
      const sopla = t >= 80.3 && t < 83.5;
      const revienta = tw(t, [82.1, 82.4], [0, 1]);
      const tiembla = t > 80.6 && t < 82.1 ? Math.sin(t * 60) * 10 : 0;
      const festeja = t > 83.5;
      const mece = Math.sin(t * 0.8) * 3;
      const boca: P2 = [850, 655];
      return (
        <Camara z={1.0}>
          <Cielo />
          <CampoEstrellas t={t} n={100} />
          {revienta < 1 && <g transform={`translate(${tiembla} 0)`}><NubeOscura x={NUBE7[0]} y={NUBE7[1]} s={0.55 * (1 - revienta)} /></g>}
          {t > 82.1 && Array.from({ length: 14 }).map((_, i) => {
            const p = tw(t, [82.1, 86.5], [0, 1], easeOut);
            const a = (i / 14) * Math.PI * 2;
            return <Estrella key={i} x={NUBE7[0] + Math.cos(a) * 220 * p} y={NUBE7[1] + Math.sin(a) * 150 * p + p * 60} r={7 + (i % 3) * 3} rot={t * 200 + i * 20} escala={t < 87.5 ? 1 : 0} />;
          })}
          {sopla && Array.from({ length: 5 }).map((_, i) => {
            const p = ((t * 30 + i * 6) % 30) / 30;
            const x = boca[0] + 80 + p * (NUBE7[0] - boca[0] - 220), y = boca[1] + (NUBE7[1] - boca[1]) * p + Math.sin(p * 12 + i) * 18 + (i - 2) * 18;
            return <path key={i} d={`M${x} ${y} q20 -12 40 0 t40 0`} fill="none" stroke="#DFF4FF" strokeWidth={5} strokeLinecap="round" />;
          })}
          <EnLaLuna t={t} id="luna7a" rot={mece}
            mochi={{
              boca: sopla ? "o" : festeja ? "abierta" : "linea", sy: 1 + 0.1 * inhala - (sopla ? 0.04 : 0), sx: 1 - 0.04 * inhala,
              mira: [1, -0.5], feliz: t > 85, rubor: festeja ? 0.6 : 0, brazoDer: festeja ? [70, -150] : [60, -40], brazoIzq: festeja ? [-70, -150] : undefined,
            }}
            lumi={{
              mira: [0.9, -0.5], brazoDer: t < 79 ? [150, -170] : festeja ? [70, -170] : undefined, brazoIzq: festeja ? [-70, -170] : undefined,
              bocaAbierta: festeja, y: 165 + (festeja ? brincos(t, 83.5, 88.4, 7, 45) : 0),
            }} />
        </Camara>
      );
    }}
  </Lienzo>
);

/* ───────────── Escena 7b: "Cuida de mí" (2.ª): le devuelve la bufanda ───────────── */
const E7b: React.FC = () => (
  <Lienzo fondo="#15173F" desde={T.cuida2} defs={<DefsG2 />} grano={0.2} papel={0.35}>
    {(t) => {
      const viaja = tw(t, [89.5, 91.5], [0, 1], easeInOut);
      const enVuelo = t > 89.5 && t < 91.5;
      const buf = lerp2([-110, 89], [110, 87], viaja);
      const acomoda = t > 91.5 && t < 93.6;
      return (
        <Camara z={1.35} cx={960} cy={640}>
          <Cielo />
          <CampoEstrellas t={t} n={100} />
          <EnLaLuna t={t} id="luna7b" rot={Math.sin(t * 0.8) * 2}
            mochi={{
              bufanda: t < 89.5, boca: "linea", mira: [0.9, -0.2], rubor: 0.4,
              brazoDer: enVuelo ? [buf[0] + 110 - 50, buf[1] - 165] : acomoda ? [190 + Math.sin(t * 16) * 10, -80] : [60, -40],
              brazoIzq: enVuelo ? [buf[0] + 110 - 150, buf[1] - 165] : undefined,
            }}
            lumi={{ bufanda: t >= 91.5, rubor: tw(t, [92, 95], [0, 1]), feliz: t > 93, mira: [-0.9, -0.2], cabeza: t > 93 ? -6 : 0 }} />
          {enVuelo && (
            <g transform={`translate(960 600) scale(1)`}>
              <Bufanda x={buf[0]} y={buf[1]} rot={Math.sin(t * 6) * 8} />
            </g>
          )}
        </Camara>
      );
    }}
  </Lienzo>
);

/* ───────────── Escena 7c: "Siembra por mí" (2.ª): constelaciones de gatito y osita ───────────── */
const GATO: P2[] = [[340, 330], [300, 220], [370, 270], [440, 250], [510, 270], [580, 220], [540, 330], [520, 410], [440, 440], [360, 410], [440, 350]];
const GATO_L: [number, number][] = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 0]];
const OSA: P2[] = [[1390, 240], [1360, 190], [1420, 180], [1480, 230], [1540, 180], [1600, 190], [1570, 240], [1590, 330], [1480, 400], [1370, 330], [1480, 320]];
const OSA_L: [number, number][] = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 0]];
const LUNA_C: P2 = [960, 720];
const E7c: React.FC = () => (
  <Lienzo fondo="#15173F" desde={T.siembra2} defs={<DefsG2 />} grano={0.2} papel={0.35}>
    {(t) => {
      const lanzamientos = Array.from({ length: 22 }).map((_, i) => ({ sale: 99.6 + i * 0.4, gato: i % 2 === 0, idx: Math.floor(i / 2) }));
      const llegadas = (gato: boolean) => lanzamientos.filter((l) => l.gato === gato && t > l.sale + 0.6).length;
      const lineas = tw(t, [108.8, 111.8], [0, 1]);
      const ultimo = lanzamientos.filter((l) => t >= l.sale && t < l.sale + 0.4).pop();
      const s = 0.75;
      const pataM: P2 = [LUNA_C[0] - 110 * s, LUNA_C[1] + (165 - 200) * s];
      const pataL: P2 = [LUNA_C[0] + 110 * s, LUNA_C[1] + (165 - 200) * s];
      return (
        <Camara z={1.0}>
          <Cielo />
          <CampoEstrellas t={t} n={70} />
          <Constelacion puntos={GATO} lineas={GATO_L} q={llegadas(true)} p={lineas} />
          <Constelacion puntos={OSA} lineas={OSA_L} q={llegadas(false)} p={lineas} />
          {lanzamientos.map((l, i) => {
            const p = (t - l.sale) / 0.6;
            if (p < 0 || p > 1) return null;
            const [x0, y0] = l.gato ? pataM : pataL;
            const [x1, y1] = l.gato ? GATO[l.idx] : OSA[l.idx];
            return <Estrella key={i} x={x0 + (x1 - x0) * easeOut(p)} y={y0 + (y1 - y0) * easeOut(p) - Math.sin(p * Math.PI) * 80} r={10} rot={t * 400} />;
          })}
          <EnLaLuna t={t} id="luna7c" x={LUNA_C[0]} y={LUNA_C[1]} R={330 * s} rot={Math.sin(t * 0.8) * 2}
            mochi={{ boca: "abierta", mira: [-0.6, -0.8], brazoIzq: ultimo?.gato ? [-60, -200] : [-58, -30] }}
            lumi={{ bocaAbierta: true, mira: [0.6, -0.8], brazoDer: ultimo && !ultimo.gato ? [60, -200] : [64, -32] }} />
        </Camara>
      );
    }}
  </Lienzo>
);

/* ───────────── Escena 7d: "Para por fin / ser algo / más que" (2.ª): marcan el ritmo ───────────── */
const E7d: React.FC = () => (
  <Lienzo fondo="#15173F" desde={T.para2} defs={<DefsG2 />} grano={0.2} papel={0.35}>
    {(t) => {
      const b = pulso(t, T.la2, 0.75);
      const golpe = Math.sin(b.fase * Math.PI);
      const lado = b.n % 2 === 0 ? 1 : -1;
      const fuerte = t > T.ser2;
      const corte = t > 121.6;
      const agacha = corte ? tw(t, [121.6, 122.1], [0, 1], easeOut) : 0;
      const tiembla = corte ? Math.sin(t * 50) * 2 * tw(t, [123, 124.4], [0, 1]) : 0;
      const piernas = corte ? 0 : lado * golpe;
      return (
        <Camara z={1.2} cx={960} cy={640}>
          <Cielo />
          <CampoEstrellas t={t} n={100} extra={corte ? 0 : (b.fase < 0.2 ? (1 - b.fase / 0.2) * 0.3 : 0)} />
          <EnLaLuna t={t} id="luna7d" rot={corte ? 0 : lado * golpe * 4}
            mochi={{
              sentado: true, cabeza: corte ? 0 : lado * golpe * 9, feliz: !corte && fuerte, boca: corte ? "linea" : "abierta",
              sy: 1 - 0.14 * agacha, sx: 1 + 0.08 * agacha, rot: tiembla + piernas * (fuerte ? 5 : 2), mira: corte ? [0.9, -0.2] : [0.6, 0],
              y: 165 - (corte ? 0 : golpe * (fuerte ? 14 : 5)),
            }}
            lumi={{
              sentado: true, cabeza: corte ? 0 : -lado * golpe * 9, feliz: !corte && fuerte, bocaAbierta: !corte && fuerte,
              sy: 1 - 0.14 * agacha, sx: 1 + 0.08 * agacha, rot: -tiembla - piernas * (fuerte ? 5 : 2), mira: corte ? [-0.9, -0.2] : [-0.6, 0],
              y: 165 - (corte ? 0 : golpe * (fuerte ? 14 : 5)),
            }} />
        </Camara>
      );
    }}
  </Lienzo>
);

/* ───────────── Escena 8: "¡LÁGRIMAS!" (2.ª): baile en la luna ───────────── */
const E8: React.FC = () => (
  <Lienzo fondo="#15173F" desde={T.la2} defs={<DefsG2 />} grano={0.2} papel={0.35}>
    {(t) => {
      const x = (t - T.la2) / 0.75;
      const b = pulso(t, T.la2, 0.75);
      const seccion = Math.floor((t - T.la2) / 6);
      const fase = b.fase, faseB = (fase + 0.5) % 1;
      const vaiven = Math.sin(Math.PI * x);
      const aterriza = (p: number) => (p < 0.15 ? 1 - 0.12 * Math.sin((p / 0.15) * Math.PI) : 1);
      let m: PropsMochi = {}, l: PropsLumi = {};
      if (seccion === 0) {
        m = { y: 165 - 55 * Math.sin(Math.PI * fase), sy: aterriza(fase), brazoIzq: [-70, -190], brazoDer: [70, -190] };
        l = { y: 165 - 55 * Math.sin(Math.PI * faseB), sy: aterriza(faseB), brazoIzq: [-70, -190], brazoDer: [70, -190] };
      } else if (seccion === 1) {
        const giro = b.n % 4 === 3 ? Math.cos(2 * Math.PI * fase) : 1;
        m = { x: -110 + 30 * vaiven, y: 165 - 18 * Math.sin(Math.PI * fase), sx: giro, brazoIzq: [-90, -100 + 60 * vaiven], brazoDer: [90, -100 - 60 * vaiven] };
        l = { x: 110 + 30 * vaiven, y: 165 - 18 * Math.sin(Math.PI * fase), sx: giro, brazoIzq: [-90, -100 - 60 * vaiven], brazoDer: [90, -100 + 60 * vaiven] };
      } else if (seccion === 2) {
        m = { y: 165 - 80 * Math.sin(Math.PI * fase), sy: aterriza(fase), rot: 8 * vaiven, brazoIzq: [-60, -200], brazoDer: [60, -200] };
        l = { y: 165 - 80 * Math.sin(Math.PI * fase), sy: aterriza(fase), rot: -8 * vaiven, brazoIzq: [-60, -200], brazoDer: [60, -200] };
      } else {
        const arriba = b.n % 2 === 0;
        m = { rot: 10 * vaiven, y: 165 - 15 * Math.sin(Math.PI * fase), brazoIzq: arriba ? [-70, -190] : [-90, -20], brazoDer: arriba ? [90, -20] : [70, -190] };
        l = { rot: -10 * vaiven, y: 165 - 15 * Math.sin(Math.PI * fase), brazoIzq: arriba ? [-90, -20] : [-70, -190], brazoDer: arriba ? [70, -190] : [90, -20] };
      }
      // las cabezas son grandes: los brazos en alto van por fuera de la cara
      const abrir = (b: P2 | undefined, w: number): P2 | undefined => (b && b[1] < -90 ? [Math.sign(b[0]) * Math.max(Math.abs(b[0]), w), b[1]] : b);
      m = { ...m, brazoIzq: abrir(m.brazoIzq, 145), brazoDer: abrir(m.brazoDer, 145) };
      l = { ...l, brazoIzq: abrir(l.brazoIzq, 140), brazoDer: abrir(l.brazoDer, 140) };
      const destello = fase < 0.2 ? (1 - fase / 0.2) * 0.6 : 0;
      const compas = Math.floor((t - T.la2) / 3);
      return (
        <Camara z={1.1} cx={960} cy={600}>
          <Cielo />
          <CampoEstrellas t={t} n={120} extra={destello} />
          <Fugaz p={((t - T.la2) % 3) / 1.0} x0={compas % 2 ? 300 : 1700} y0={-60 + (compas % 3) * 60} dir={compas % 2 ? -1 : 1} />
          {/* lluvia de estrellitas */}
          {Array.from({ length: 30 }).map((_, i) => {
            const dur = 3 + azar(i + 9) * 2;
            const p = ((t - T.la2 + azar(i) * dur) % dur) / dur;
            return <Estrella key={i} x={azar(i + 40) * 1920} y={-50 + p * 1180} r={5 + (i % 3) * 2} rot={t * 200 + i * 30} luz={0.6} />;
          })}
          {t < T.la2 + 1 && Array.from({ length: 20 }).map((_, i) => {
            const p = tw(t, [T.la2, T.la2 + 1], [0, 1], easeOut);
            const a = (i / 20) * Math.PI * 2;
            return <Estrella key={"e" + i} x={960 + Math.cos(a) * 700 * p} y={560 + Math.sin(a) * 450 * p} r={10} rot={t * 300} />;
          })}
          <EnLaLuna t={t} id="luna8" y={640} rot={8 * vaiven}
            mochi={{ boca: "abierta", feliz: b.n % 4 < 2, rubor: 0.5, mira: [0.6, -0.2], ...m }}
            lumi={{ bocaAbierta: true, feliz: b.n % 4 >= 2, rubor: 0.5, mira: [-0.6, -0.2], bufanda: true, ...l }} />
        </Camara>
      );
    }}
  </Lienzo>
);

/* ───────────── Escena 9: final ───────────── */
const E9: React.FC = () => (
  <Lienzo fondo="#15173F" desde={T.final} defs={<DefsG2 />} grano={0.2} papel={0.35}
    encima={(t) => <rect x={0} y={0} width={1920} height={1080} fill="#15173F" opacity={tw(t, [151.2, 152.8], [0, 1], easeIn)} />}>
    {(t) => {
      const sienta = t > 147.6;
      const z = tw(t, [147.0, 152.5], [1.3, 0.42], easeInOut);
      const titulo = tw(t, [149.4, 150.2], [0, 1], easeOutBack);
      return (
        <g>
          <Camara z={z} cx={960} cy={600}>
            <Cielo />
            <CampoEstrellas t={t} n={260} x0={-2600} y0={-1600} ancho={7100} alto={4300} />
            <EnLaLuna t={t} id="luna9" y={600} rot={Math.sin(t * 0.7) * 3}
              mochi={{ sentado: sienta, feliz: true, rubor: 0.7, cabeza: sienta ? 14 : 0, x: sienta ? -80 : -110, boca: "linea" }}
              lumi={{ sentado: sienta, feliz: true, rubor: 0.6, bufanda: true, x: sienta ? 90 : 110 }} />
          </Camara>
          {titulo > 0 && (
            <g>
              <text x={960} y={230} textAnchor="middle" fontFamily={letraTitulo} fontSize={170 * titulo} fill="#FFF3A0" opacity={0.35}
                stroke="#FFF3A0" strokeWidth={30} strokeLinejoin="round">Borra de mí</text>
              <text x={960} y={230} textAnchor="middle" fontFamily={letraTitulo} fontSize={170 * titulo} fill="#FFF3A0" stroke={TI} strokeWidth={12}
                paintOrder="stroke fill" strokeLinejoin="round">Borra de mí</text>
            </g>
          )}
        </g>
      );
    }}
  </Lienzo>
);

const TRAMOS: [number, number, React.FC][] = [
  [T.intro, T.borra1, E0],
  [T.borra1, T.cuida1, E1],
  [T.cuida1, T.siembra1, E2],
  [T.siembra1, T.para1, E3],
  [T.para1, T.la1 - 3.2, E4],
  [T.la1 - 3.2, T.interludio, Guion2LagrimasV2],
  [T.interludio, T.borra2, E6],
  [T.borra2, T.cuida2, E7a],
  [T.cuida2, T.siembra2, E7b],
  [T.siembra2, T.para2, E7c],
  [T.para2, T.la2, E7d],
  [T.la2, T.final, E8],
  [T.final, T.fin, E9],
];

export const Guion2Completo: React.FC = () => (
  <AbsoluteFill style={{ background: "#15173F" }}>
    <Audio src={staticFile("audio/borrademi.mp3")} />
    {TRAMOS.map(([a, b, Escena], i) => (
      <Sequence key={i} from={fr(a)} durationInFrames={fr(b) - fr(a)}>
        <Escena />
      </Sequence>
    ))}
  </AbsoluteFill>
);
