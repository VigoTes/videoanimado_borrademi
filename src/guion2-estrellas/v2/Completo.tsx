import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/GochiHand";
import { azar, easeIn, easeInOut, easeOut, easeOutBack, tw, type P2 } from "../../comun/anim";
import { Lienzo } from "../../comun/Lienzo";
import { blob } from "../../comun/rudo";
import { fr, pulso, T } from "../../comun/tiempos";
import { TINTA as TI } from "./colores";
import { Guion2LagrimasV2 } from "./Escena5Lagrimas";
import { Buho, ConstelacionViva, Flotan, Lluvia, Luciernagas, NubeBlanca, Soplido, Tin } from "./extras";
import { Frasco } from "./Frasco";
import { Lumi } from "./Lumi";
import { Bufanda, Mochi } from "./Mochi";
import {
  CampoEstrellas, Cielo, Colina, DefsG2, Estrella, Fugaz, Humo, luzMochi, LunaCreciente, LunaRedonda, NubeOscura,
} from "./piezas";

const { fontFamily: letraTitulo } = loadFont();

type Plano = { z: number; cx?: number; cy?: number; dx?: number; dy?: number };
const Camara: React.FC<Plano & { children: React.ReactNode }> = ({ z = 1, cx = 960, cy = 540, dx = 0, dy = 0, children }) => (
  <g transform={`translate(${cx + dx} ${cy + dy}) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g>
);
/** Cortes de cámara: el último plano cuyo tiempo ya pasó. */
const cortes = (t: number, lista: [number, Plano][]): Plano => {
  let p = lista[0][1];
  for (const [t0, pl] of lista) if (t >= t0) p = pl;
  return p;
};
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
const FONDO = { fondo: "#15173F", defs: <DefsG2 />, grano: 0.2, papel: 0.35 };

/* ───────────── Escena 0: intro (la cámara baja desde el cielo vacío) ───────────── */
const E0: React.FC = () => (
  <Lienzo {...FONDO} desde={T.intro}>
    {(t) => {
      const lumiX = 1760 + (1380 - 1760) * tw(t, [2.4, 4.4], [0, 1], easeOut);
      const paso = t > 2.4 ? -Math.abs(Math.sin(t * Math.PI * 2.6)) * 8 : 0;
      const baja = tw(t, [0, 3], [650, 0], easeInOut);
      const luc: P2 = lerp2([1500, 560], [640, 700], tw(t, [0.8, 4.4], [0, 1]));
      return (
        <Camara z={tw(t, [0, 4.4], [1, 1.06])} cx={960} cy={640} dy={baja}>
          <Cielo />
          <LunaRedonda x={LUNA[0]} y={LUNA[1]} luz={0} />
          <Colina t={t} />
          <Buho t={t} estado="dormido" />
          <Luciernagas t={t} n={1} centro={luc} radio={30} semilla={1} />
          <Mochi f={t * 30} x={MOCHI_X} y={SUELO} animo={0} boca="triste" sat={0} bri={0.7} sentado lagrimas mira={[0, 0.8]} brazoIzq={[-30, -20]} brazoDer={[30, -20]} />
          <Lumi f={t * 30} x={lumiX} y={SUELO + paso} brazoIzq={[-70, -60]} mira={[-0.9, 0.2]} />
          <FrascoEsc f={t * 30} x={lumiX - 75} y={SUELO + paso - 120} brillo={0} rayos={0} corcho={false} s={0.75} />
        </Camara>
      );
    }}
  </Lienzo>
);

/* ───────────── Escena 1: "Borra de mí / lo malo": la nubecita le llueve, Lumi la espanta y la sopla ───────────── */
const E1: React.FC = () => (
  <Lienzo {...FONDO} desde={T.borra1}>
    {(t) => {
      const { sat, bri } = mochiLuz(t);
      const camina = tw(t, [4.4, 7.4], [0, 1], easeInOut);
      const lumiX = 1380 + (1060 - 1380) * camina;
      const sentada = t > 7.6;
      const paso = !sentada && t < 7.4 ? -Math.abs(Math.sin(t * Math.PI * 2.4)) * 8 : 0;
      const espanta = t > 7.6 && t < 9.0;
      const seca = t > 9 && t < 12.3;
      const sopla = t >= 12.3 && t < 13.3;
      const mejilla: P2 = [924 - lumiX, 694 - (SUELO + 18) + Math.sin(t * 14) * 12];
      const disuelve = tw(t, [12.8, 14.8], [0, 1]);
      const esquiva = espanta ? Math.sin((t - 7.6) * 9) * 40 : 0;
      const nube: P2 = [MOCHI_X + esquiva, 470 + Math.sin(t * 2) * 6];
      const plano = cortes(t, [[4.4, { z: 1.25, cy: 640 }], [9.0, { z: 1.9, cx: 965, cy: 650 }], [12.3, { z: 1.25, cy: 640 }]]);
      return (
        <Camara {...plano}>
          <Cielo />
          <LunaRedonda x={LUNA[0]} y={LUNA[1]} luz={0} />
          <Colina t={t} />
          <Buho t={t} estado="dormido" />
          <Luciernagas t={t} n={5} centro={[1450, 520]} radio={200} semilla={2} />
          <FrascoEsc f={t * 30} x={sentada ? 1190 : lumiX - 75} y={sentada ? SUELO - 50 : SUELO + paso - 120} brillo={0} rayos={0} corcho={false} s={0.75} />
          <Lluvia t={t} x={nube[0]} y={nube[1] + 30} ancho={90} alto={120} op={1 - tw(t, [11.5, 12.8], [0, 1])} />
          <Mochi f={t * 30} x={MOCHI_X} y={SUELO} animo={tw(t, [13, 15], [0, 0.15])} boca={t > 14 ? "linea" : "triste"} sat={sat} bri={bri} sentado
            lagrimas={t < 12.3} mira={t > 9.5 ? [0.9, 0] : espanta ? [0.3, -0.9] : [0, 0.8]} cabeza={tw(t, [14, 15.5], [0, 6])} brazoIzq={[-30, -20]} brazoDer={[30, -20]} />
          <Lumi f={t * 30} x={lumiX} y={SUELO + paso} sentado={sentada} bocaAbierta={sopla}
            brazoIzq={seca ? mejilla : espanta ? [-150 + Math.sin(t * 16) * 30, -150] : [-62, -40]} mira={espanta ? [-0.7, -0.8] : sopla ? [-0.8, -0.6] : [-0.9, 0.1]} />
          <Soplido t={t} de={[lumiX - 80, 650]} a={[nube[0] + 60, nube[1] + 20]} op={sopla ? 1 : 0} />
          {disuelve < 1 && <NubeOscura x={nube[0]} y={nube[1]} s={0.55 * (1 - disuelve * 0.7)} op={1 - disuelve} />}
          <Humo x={nube[0]} y={nube[1]} p={disuelve} />
        </Camara>
      );
    }}
  </Lienzo>
);

/* ───────────── Escena 2: "Cuida de mí / despacio": la bufanda y la cola que abraza ───────────── */
const E2: React.FC = () => (
  <Lienzo {...FONDO} desde={T.cuida1}>
    {(t) => {
      const { sat, bri } = mochiLuz(t);
      const viaja = tw(t, [17.6, 19.8], [0, 1], easeInOut);
      const enVuelo = t > 17.6 && t < 19.8;
      const buf = lerp2([1060, 730], [MOCHI_X, 732], viaja);
      const acurruca = tw(t, [22, 24], [0, 1], easeInOut);
      const abraza = tw(t, [23.2, 25.6], [0, 1], easeInOut);
      const plano = cortes(t, [[16.4, { z: 1.35, cy: 620 }], [17.4, { z: 2.1, cx: 960, cy: 690 }], [20.2, { z: tw(t, [20.2, 28], [1.35, 1.5]), cy: 620 }]]);
      const mochi = (
        <Mochi f={t * 30} x={MOCHI_X + 30 * acurruca} y={SUELO} animo={0.15} boca="linea" sat={sat} bri={bri} sentado bufanda={t >= 19.8} colaAbrazo={abraza}
          mira={[0.9, -0.1]} cabeza={6 + 10 * acurruca} rot={5 * acurruca} rubor={tw(t, [22.5, 27], [0, 0.9])} brazoIzq={[-30, -20]} brazoDer={[30, -20]} />
      );
      const lumi = (
        <Lumi f={t * 30} x={1060} y={SUELO} sentado bufanda={t < 17.6} mira={abraza > 0.5 ? [-0.7, 0.6] : [-0.9, 0.1]} feliz={t > 24} rubor={abraza * 0.6}
          brazoIzq={enVuelo ? [buf[0] - 1060 - 60, buf[1] - (SUELO + 18)] : [-62, -40]} brazoDer={enVuelo ? [buf[0] - 1060 + 70, buf[1] - (SUELO + 18)] : [64, -32]} />
      );
      return (
        <Camara {...plano}>
          <Cielo />
          <LunaRedonda x={LUNA[0]} y={LUNA[1]} luz={0} />
          <Colina t={t} />
          <Buho t={t} estado="dormido" />
          <Luciernagas t={t} n={7} centro={lerp2([1450, 520], [980, 560], tw(t, [21.9, 26], [0, 1]))} radio={tw(t, [21.9, 26], [220, 140])} modo={t > 24 ? "curiosa" : "pasea"} semilla={2} />
          <FrascoEsc f={t * 30} x={1190} y={SUELO - 50} brillo={0} rayos={0} corcho={false} s={0.75} />
          {/* con la cola enroscada, Mochi va delante de Lumi */}
          {abraza > 0 ? <>{lumi}{mochi}</> : <>{mochi}{lumi}</>}
          {enVuelo && <Bufanda x={buf[0]} y={buf[1]} rot={Math.sin(t * 6) * 8} />}
        </Camara>
      );
    }}
  </Lienzo>
);

/* ───────────── Escena 3: "Siembra por mí / este llanto": Lumi atrapa lágrimas como arquera ───────────── */
const FRASCO3: P2 = [990, 715];
// cada lágrima llega a un sitio distinto y Lumi corre el frasco hasta ahí (salta, se estira, se lanza)
const ATRAPA: P2[] = [[0, 0], [70, -130], [-40, 20], [140, -30], [10, -230], [160, 50], [-30, -90], [110, -170], [40, 30], [0, 0]];
const LAGRIMAS = ATRAPA.map((d, i) => ({ sale: 29.3 + i * 0.75, llega: 29.3 + i * 0.75 + 0.8, ojo: (i % 2 ? [898, 660] : [822, 656]) as P2, d }));
const posFrasco = (t: number): P2 => {
  let prev: P2 = [0, 0], prevT = 28.7;
  for (const l of LAGRIMAS) {
    if (t <= l.llega) {
      const p = tw(t, [Math.max(prevT + 0.05, l.llega - 0.55), l.llega - 0.08], [0, 1], easeInOut);
      return lerp2([FRASCO3[0] + prev[0], FRASCO3[1] + prev[1]], [FRASCO3[0] + l.d[0], FRASCO3[1] + l.d[1]], p);
    }
    prev = l.d; prevT = l.llega;
  }
  return FRASCO3;
};
const E3: React.FC = () => (
  <Lienzo {...FONDO} desde={T.siembra1}>
    {(t) => {
      const { sat, bri } = mochiLuz(t);
      const sube = tw(t, [28.0, 28.7], [0, 1], easeOutBack);
      const destino = posFrasco(t);
      const frasco = t < 28.7 ? lerp2([1190, SUELO - 50], FRASCO3, sube) : destino;
      const dx = frasco[0] - FRASCO3[0], dy = frasco[1] - FRASCO3[1];
      const atrapadas = LAGRIMAS.filter((l) => t > l.llega).length;
      const brillo = 0.1 + 0.9 * (atrapadas / LAGRIMAS.length);
      const tapado = t < 28.8 || t > 39.6;
      const pop = tw(t, [28.8, 29.4], [0, 1]);
      // Lumi sigue al frasco: salta si va alto, se lanza si va lejos
      const lumiX = 1060 + dx * 0.45;
      const lumiY = SUELO + Math.min(0, dy) * 0.55;
      const lumiRot = dx > 100 ? 14 : dx < -20 ? -8 : 0;
      const sentada = Math.abs(dx) < 30 && dy > -40;
      // luciérnaga curiosa: entra al frasco, da vueltas y sale mareada
      const lucIn = tw(t, [37.0, 37.8], [0, 1], easeInOut);
      const lucOut = tw(t, [38.6, 40.2], [0, 1]);
      const bocaF: P2 = [FRASCO3[0], FRASCO3[1] - 60];
      let luc: P2 = lerp2([1300, 520], bocaF, lucIn);
      if (t >= 37.8 && t < 38.6) luc = [FRASCO3[0] + Math.cos(t * 14) * 18, FRASCO3[1] - 10 + Math.sin(t * 14) * 14];
      if (t >= 38.6) luc = [bocaF[0] + lucOut * 260 + Math.cos(t * 9) * 40 * (1 - lucOut * 0.5), bocaF[1] - lucOut * 200 + Math.sin(t * 9) * 30];
      const risa = t > 38.8;
      const plano = cortes(t, [[28, { z: 1.3, cy: 640 }], [36.8, { z: 1.9, cx: 1000, cy: 640 }], [39.3, { z: 1.3, cy: 640 }]]);
      return (
        <Camara {...plano}>
          <Cielo />
          <LunaRedonda x={LUNA[0]} y={LUNA[1]} luz={0} />
          <Colina t={t} />
          <Buho t={t} estado="dormido" />
          <Luciernagas t={t} n={6} centro={[980, 520]} radio={260} modo="curiosa" semilla={2} />
          <circle cx={frasco[0]} cy={frasco[1]} r={260 * brillo} fill="url(#glowLagrimaV2)" opacity={0.6} />
          <Mochi f={t * 30} x={MOCHI_X + 30} y={SUELO} animo={0.2 + 0.15 * brillo} boca={risa ? "abierta" : brillo > 0.6 ? "o" : "triste"} feliz={risa} sat={sat} bri={bri + 0.1 * brillo} sentado
            mira={t > 36.8 ? [0.9, -0.2] : [0.8, 0.5]} cabeza={10} rubor={0.7} brazoIzq={[-30, -20]} brazoDer={[30, -20]} />
          <Lumi f={t * 30} x={lumiX} y={lumiY} rot={lumiRot} sentado={sentada} mira={[-0.6, dy < -60 ? -0.6 : 0.6]} bocaAbierta={dy < -150 || risa} feliz={risa}
            brazoIzq={[frasco[0] - lumiX + 40, frasco[1] - (lumiY + 18)]} brazoDer={[frasco[0] - lumiX + 46, frasco[1] - (lumiY + 18) + 20]} />
          <FrascoEsc f={t * 30} x={frasco[0]} y={frasco[1]} brillo={brillo} rayos={0} corcho={tapado} s={0.85} />
          {!tapado && pop < 1 && <Corcho x={FRASCO3[0] + 160 * pop} y={FRASCO3[1] - 75 - 160 * pop + 230 * pop * pop} rot={400 * pop} />}
          {!tapado && pop >= 1 && <Corcho x={FRASCO3[0] + 200} y={SUELO + 8} rot={40} />}
          {/* lágrimas que vuelan al frasco, cada una a un sitio distinto */}
          {LAGRIMAS.map((l, i) => {
            const p = (t - l.sale) / 0.8;
            const boca: P2 = [FRASCO3[0] + l.d[0], FRASCO3[1] + l.d[1] - 60];
            if (p > 1) return <Tin key={i} x={boca[0]} y={boca[1]} p={(t - l.llega) / 0.4} />;
            if (p < 0) return null;
            const [x0, y0] = [l.ojo[0] + 30, l.ojo[1]];
            const x = x0 + (boca[0] - x0) * p, y = y0 + (boca[1] - y0) * p - Math.sin(p * Math.PI) * 110;
            return (
              <g key={i}>
                <circle cx={x} cy={y} r={20} fill="url(#glowLagrimaV2)" />
                <path d={blob(x, y, 6, 9, i + 1200, 0.1, 6)} fill="#DFF4FF" stroke={TI} strokeWidth={3} />
              </g>
            );
          })}
          {t > 36.9 && t < 40.4 && <Luciernagas t={t} n={1} centro={luc} radio={1} semilla={9} />}
          {t > 38.6 && t < 40.2 && [0, 1, 2].map((k) => {
            const a = t * 8 + (k * Math.PI * 2) / 3;
            return <Estrella key={k} x={luc[0] + Math.cos(a) * 34} y={luc[1] - 34 + Math.sin(a) * 10} r={6} rot={t * 300} luz={0.4} />;
          })}
        </Camara>
      );
    }}
  </Lienzo>
);

/* ───────────── Escena 4: "Para por fin / ser algo" (crescendo con cortes cada vez más rápidos) ───────────── */
const E4: React.FC = () => (
  <Lienzo {...FONDO} desde={T.para1}>
    {(t) => {
      const parados = t > 40.9;
      const mueve = tw(t, [41.4, 43.6], [0, 1], easeInOut);
      const lumiX = 1060 + (LUMI_X - 1060) * mueve;
      const mochiX = MOCHI_X + 30 * (1 - mueve);
      const frasco = lerp2(FRASCO3, [980, 690], mueve);
      const toma = tw(t, [43.6, 44.6], [0, 1], easeOutBack);
      const vibra = tw(t, [46, 49.15], [0, 2]) * Math.sin(t * 63);
      const jarra: Plano = { z: 2.2, cx: 980, cy: 680 };
      const caras: Plano = { z: 1.8, cx: 980, cy: 600 };
      const general: Plano = { z: 1.05, cx: 980, cy: 640 };
      const plano = cortes(t, [
        [40.4, { z: tw(t, [40.4, 44], [1.15, 1.05]), cx: 980, cy: 640 }],
        [44.0, jarra], [45.5, caras], [46.75, general], [47.5, jarra], [48.1, caras], [48.5, jarra], [48.8, general],
      ]);
      const buho = t < 45 ? "dormido" : t < 47.5 ? "gruñon" : "despierto";
      return (
        <Camara {...plano}>
          <Cielo />
          <LunaRedonda x={LUNA[0]} y={LUNA[1]} luz={0} />
          <Colina t={t} />
          <Buho t={t} estado={buho} mira={[0.8, 0.5]} />
          <Flotan t={t} p={tw(t, [44, 49.15], [0, 0.7])} />
          <circle cx={frasco[0]} cy={frasco[1]} r={260} fill="url(#glowLagrimaV2)" opacity={0.5} />
          <Luciernagas t={t} n={10} centro={[980, 640]} radio={300} modo={t > 45 ? "espiral" : "curiosa"} p={tw(t, [45, 49.15], [0, 1])} semilla={2} />
          <Lumi f={t * 30} x={lumiX} y={SUELO} sentado={!parados} brazoIzq={[-78, -85]} mira={t > 46 ? [-0.6, 0.5] : [-0.8, 0]} />
          <FrascoEsc f={t * 30} x={frasco[0] + vibra} y={frasco[1]} brillo={1} rayos={tw(t, [46, 49.15], [0, 0.3])} corcho s={0.85 + 0.15 * mueve} />
          <Mochi f={t * 30} x={mochiX} y={SUELO} animo={0.25} boca="linea" sat={0.5} bri={0.85} sentado={!parados}
            brazoDer={lerp2([30, -20], [80, -90], toma)} mira={t > 46 ? [0.6, 0.5] : [0.8, 0]} rubor={0.5} />
        </Camara>
      );
    }}
  </Lienzo>
);

/* ───────────── Escena 6: interludio, un viaje entre las estrellas ───────────── */
const E6: React.FC = () => (
  <Lienzo {...FONDO} desde={T.interludio}>
    {(t) => {
      const fondo = <Cielo />;
      // A (59.15–62.4): flotan girando
      if (t < 62.4) {
        const giro = (t - T.interludio) * 16;
        const cx = 960 + Math.sin(t * 0.4) * 80, cy = 560 + Math.cos(t * 0.5) * 40;
        return (
          <Camara z={1.0}>
            {fondo}
            <g transform={`translate(${-(t - T.interludio) * 12} 0)`}><CampoEstrellas t={t} n={120} ancho={2800} /></g>
            <LunaRedonda x={1650} y={230} luz={1} ojos={1} s={0.6} />
            <Fugaz p={(t - 60.6) / 0.9} x0={1700} y0={-80} />
            <g transform={`translate(${cx} ${cy}) rotate(${giro}) translate(0 120)`}>
              <Mochi f={t * 30} x={-110} y={0} animo={1} boca="linea" rubor={0.4} brazoDer={[110, -70]} mira={[0.4, -0.5]} />
              <Lumi f={t * 30} x={110} y={0} rubor={0.3} brazoIzq={[-110, -70]} mira={[-0.4, -0.5]} />
            </g>
          </Camara>
        );
      }
      // B (62.4–66.0): se suben a una estrella fugaz como a un trineo
      if (t < 66.0) {
        const llega = tw(t, [62.4, 62.9], [0, 1], easeOut);
        const sevan = tw(t, [65.5, 66.0], [0, 1], easeIn);
        const sx = 2300 + (960 - 2300) * llega - 1500 * sevan;
        const bob = Math.sin(t * 7) * 10;
        const corre = (t - 62.4) * 1400;
        return (
          <Camara z={1.0}>
            {fondo}
            <g transform={`translate(${-(corre % 2400)} 0)`}><CampoEstrellas t={t} n={110} ancho={2400} x0={0} /></g>
            <g transform={`translate(${2400 - (corre % 2400)} 0)`}><CampoEstrellas t={t} n={110} ancho={2400} x0={0} /></g>
            {Array.from({ length: 7 }).map((_, i) => {
              const y = 120 + i * 140, x = 1920 - ((corre * 1.6 + i * 500) % 2600);
              return <line key={i} x1={x} y1={y} x2={x + 160} y2={y} stroke="#DFF4FF" strokeWidth={5} strokeLinecap="round" opacity={0.5} />;
            })}
            <g transform={`translate(${sx} ${560 + bob})`}>
              {[0, 1, 2, 3].map((k) => <line key={k} x1={120} y1={-20 + k * 40} x2={720 + k * 70} y2={-20 + k * 40 - 50} stroke="#FFF3A0" strokeWidth={22 - k * 4} strokeLinecap="round" strokeDasharray="70 26" opacity={0.85} />)}
              <Estrella x={0} y={40} r={130} rot={-8 + Math.sin(t * 5) * 6} />
              {t > 62.75 && sevan < 0.5 && (
                <g>
                  <Mochi f={t * 30} x={-80} y={-40} animo={1} boca="abierta" feliz={t > 64} sentado rubor={0.6} brazoDer={[80, -160]} brazoIzq={[-140, -60]} mira={[-0.6, -0.2]} />
                  <Lumi f={t * 30} x={80} y={-40} sentado bocaAbierta rubor={0.6} brazoIzq={[-140, -160]} brazoDer={[140, -160]} mira={[-0.6, -0.2]} bufanda={false} />
                </g>
              )}
            </g>
            {/* cuando la estrella se va, ellos siguen de largo cayendo */}
            {sevan >= 0.5 && (
              <g transform={`translate(${960} ${520 + (t - 65.75) * 900})`}>
                <Mochi f={t * 30} x={-80} y={0} animo={1} boca="o" rubor={0.6} brazoDer={[120, -170]} brazoIzq={[-120, -170]} mira={[0, 0.8]} />
                <Lumi f={t * 30} x={80} y={0} bocaAbierta rubor={0.6} brazoIzq={[-140, -170]} brazoDer={[140, -170]} mira={[0, 0.8]} />
              </g>
            )}
          </Camara>
        );
      }
      // C (66.0–69.6): rebotan en una nube como en una cama elástica
      if (t < 69.6) {
        const nubeY = 860;
        const per = 0.9;
        const k = (t - 66.0) / per;
        const fase = k - Math.floor(k);
        const contacto = fase < 0.12;
        const alto = Math.floor(k) === 0 ? 0.6 : 1;
        const y = nubeY - 70 - (contacto ? 0 : Math.sin(Math.PI * (fase - 0.12) / 0.88) * 330 * alto);
        const aplasta = contacto ? Math.sin((fase / 0.12) * Math.PI) : 0;
        const ultimo = k >= 3;
        const voltereta = ultimo ? Math.min(1, (fase - 0.12) / 0.8) * 360 : 0;
        return (
          <Camara z={1.0}>
            {fondo}
            <CampoEstrellas t={t} n={120} />
            <LunaRedonda x={1650} y={230} luz={1} ojos={1} s={0.6} />
            <NubeBlanca x={960} y={nubeY} s={1.5} aplasta={aplasta} />
            <g transform={`rotate(${voltereta} 840 ${y - 120})`}>
              <Mochi f={t * 30} x={840} y={y} animo={1} boca="abierta" feliz={!contacto} rubor={0.6} sy={contacto ? 1 - aplasta * 0.18 : 1.06} sx={contacto ? 1 + aplasta * 0.1 : 0.95}
                brazoDer={contacto ? [70, -30] : [140, -170]} brazoIzq={contacto ? [-60, -30] : [-140, -170]} mira={[0.5, -0.4]} />
            </g>
            <g transform={`rotate(${-voltereta} 1080 ${y - 120})`}>
              <Lumi f={t * 30} x={1080} y={y} bocaAbierta feliz={!contacto} rubor={0.6} sy={contacto ? 1 - aplasta * 0.18 : 1.06} sx={contacto ? 1 + aplasta * 0.1 : 0.95}
                brazoIzq={contacto ? [-62, -40] : [-140, -170]} brazoDer={contacto ? [64, -32] : [140, -170]} mira={[-0.5, -0.4]} />
            </g>
          </Camara>
        );
      }
      // D (69.6–73.2): rayuela sobre una constelación
      if (t < 73.2) {
        const piedras: P2[] = [[330, 760], [560, 700], [790, 760], [1020, 700], [1250, 760], [1480, 700], [1710, 760]];
        const salto = (t - 69.6) / 0.5;
        const pos = (n: number): P2 => {
          const i = Math.max(0, Math.min(piedras.length - 1, Math.floor(n)));
          const j = Math.min(piedras.length - 1, i + 1);
          const f = Math.max(0, Math.min(1, n - Math.floor(n)));
          const p = n >= piedras.length - 1 ? piedras[piedras.length - 1] : lerp2(piedras[i], piedras[j], easeInOut(f));
          return [p[0], p[1] - Math.sin(Math.PI * f) * 120 * (n < piedras.length - 1 ? 1 : 0)];
        };
        const m = pos(salto), l = pos(salto - 1.5);
        return (
          <Camara z={1.0}>
            {fondo}
            <CampoEstrellas t={t} n={100} />
            <LunaRedonda x={1650} y={230} luz={1} ojos={1} s={0.6} mira={[-0.6, 0.6]} />
            <polyline points={piedras.map((p) => p.join(",")).join(" ")} fill="none" stroke="#FFF3A0" strokeWidth={4} strokeDasharray="12 9" opacity={0.8} />
            {piedras.map(([x, y], i) => {
              const pisada = Math.abs(salto - i) < 0.25 || Math.abs(salto - 1.5 - i) < 0.25;
              return <Estrella key={i} x={x} y={y} r={pisada ? 26 : 18} rot={i * 20} luz={pisada ? 1 : 0.6} />;
            })}
            <Lumi f={t * 30} x={l[0]} y={l[1] - 10} feliz bocaAbierta rubor={0.5} brazoIzq={[-130, -140]} brazoDer={[130, -140]} mira={[0.6, 0.3]} />
            <Mochi f={t * 30} x={m[0]} y={m[1] - 10} animo={1} boca="abierta" feliz rubor={0.5} brazoIzq={[-120, -150]} brazoDer={[120, -150]} mira={[0.6, 0.3]} />
          </Camara>
        );
      }
      // E (73.2–76.4): la luna, de cerca, les guiña el ojo; se ríen tomados de la mano
      const risa = t > 74.6;
      const sacude = risa ? Math.abs(Math.sin(t * 18)) * 0.05 : 0;
      const saluda = t > 73.5 && t < 74.6;
      return (
        <Camara z={1.0}>
          {fondo}
          <CampoEstrellas t={t} n={100} />
          <LunaRedonda x={1440} y={560} luz={1} ojos={1} s={3.4} guino={t > 74.3 && t < 75.1} mira={[-0.8, 0]} />
          <g transform={`translate(${560 + Math.sin(t) * 20} ${620 + Math.sin(t * 1.4) * 16}) rotate(${Math.sin(t * 0.8) * 6})`}>
            <Mochi f={t * 30} x={-110} y={0} animo={1} boca={risa ? "abierta" : "linea"} feliz={risa} rubor={0.7} sy={1 - sacude}
              brazoDer={[110, -70]} brazoIzq={saluda ? [-140 + Math.sin(t * 14) * 25, -170] : [-58, -30]} mira={[0.9, -0.1]} />
            <Lumi f={t * 30} x={110} y={0} bocaAbierta={risa} feliz={risa} rubor={0.7} sy={1 - sacude}
              brazoIzq={[-110, -70]} brazoDer={saluda ? [150 + Math.sin(t * 14 + 1) * 25, -170] : [64, -32]} mira={[0.9, -0.1]} />
          </g>
        </Camara>
      );
    }}
  </Lienzo>
);

/* ───────────── En la luna creciente: los dos dentro del cuenco ───────────── */
type PropsMochi = Partial<React.ComponentProps<typeof Mochi>>;
type PropsLumi = Partial<React.ComponentProps<typeof Lumi>>;
const EnLaLuna: React.FC<{
  t: number; id: string; x?: number; y?: number; R?: number; rot?: number; mochi?: PropsMochi; lumi?: PropsLumi; feliz?: boolean; risa?: number; encima?: React.ReactNode;
}> = ({ t, id, x = 960, y = 600, R = 330, rot = 0, mochi = {}, lumi = {}, feliz = true, risa = 0, encima }) => (
  <LunaCreciente id={id} x={x} y={y} R={R} rot={rot} feliz={feliz} risa={risa}>
    <g transform={`scale(${R / 330})`}>
      <Mochi f={t * 30} x={-110} y={165} animo={1} boca="linea" mira={[0.6, 0]} {...mochi} />
      <Lumi f={t * 30} x={110} y={165} mira={[-0.6, 0]} {...lumi} />
      {encima}
    </g>
  </LunaCreciente>
);

/* Constelaciones de gatito y osita (escenas 7c, 7d y 8) */
const GATO: P2[] = [[340, 330], [300, 220], [370, 270], [440, 250], [510, 270], [580, 220], [540, 330], [520, 410], [440, 440], [360, 410], [440, 350]];
const GATO_L: [number, number][] = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 0]];
const OSA: P2[] = [[1390, 240], [1360, 190], [1420, 180], [1480, 230], [1540, 180], [1600, 190], [1570, 240], [1590, 330], [1480, 400], [1370, 330], [1480, 320]];
const OSA_L: [number, number][] = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 0]];
const Constelaciones: React.FC<{ qG?: number; qO?: number; p?: number; vida: number; brazoG: number; brazoO: number; dy?: number; rot?: number }> = ({
  qG = 11, qO = 11, p = 1, vida, brazoG, brazoO, dy = 0, rot = 0,
}) => (
  <g>
    <ConstelacionViva puntos={GATO} lineas={GATO_L} q={qG} p={p} hombro={7} angulo={brazoG} vida={vida} dy={dy} rot={rot} />
    <ConstelacionViva puntos={OSA} lineas={OSA_L} q={qO} p={p} hombro={9} angulo={brazoO} vida={vida} dy={dy} rot={-rot} />
  </g>
);

/* ───────────── Escena 7a: "Borra de mí" (2.ª): sopla la última nube oscura; la luna tiene cosquillas ───────────── */
const NUBE7: P2 = [1560, 270];
const E7a: React.FC = () => (
  <Lienzo {...FONDO} desde={T.borra2}>
    {(t) => {
      const inhala = t < 80.3 ? tw(t, [78.5, 80.3], [0, 1]) : 0;
      const sopla = t >= 80.3 && t < 83.5;
      const revienta = tw(t, [82.1, 82.4], [0, 1]);
      const tiembla = t > 80.6 && t < 82.1 ? Math.sin(t * 60) * 10 : 0;
      const festeja = t > 83.5;
      const cosquillas = festeja ? 1 : 0;
      const mece = Math.sin(t * 0.8) * 3 + cosquillas * Math.sin(t * 22) * 3;
      const boca: P2 = [850, 655];
      const plano = cortes(t, [[76.4, { z: 1.0 }], [80.3, { z: 1.25, cx: 1250, cy: 480 }], [83.5, { z: 1.0 }]]);
      const aterriza = tw(t, [76.4, 77.4], [0, 1], easeOutBack);
      return (
        <Camara {...plano}>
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
          <EnLaLuna t={t} id="luna7a" rot={mece} y={600 - 300 * (1 - aterriza)} risa={cosquillas}
            mochi={{
              boca: sopla ? "o" : festeja ? "abierta" : "linea", sy: 1 + 0.1 * inhala - (sopla ? 0.04 : 0), sx: 1 - 0.04 * inhala,
              mira: [1, -0.5], feliz: t > 85, rubor: festeja ? 0.6 : 0, brazoDer: festeja ? [145, -150] : [60, -40], brazoIzq: festeja ? [-145, -150] : undefined,
              y: 165 + (festeja ? brincos(t, 84.2, 88.4, 6, 35) : 0),
            }}
            lumi={{
              mira: [0.9, -0.5], brazoDer: t < 79 ? [150, -170] : festeja ? [140, -170] : undefined, brazoIzq: festeja ? [-140, -170] : undefined,
              bocaAbierta: festeja, y: 165 + (festeja ? brincos(t, 83.5, 88.4, 7, 45) : 0),
            }} />
          {/* rayitas de risa de la luna */}
          {festeja && [0, 1, 2].map((k) => {
            const ph = ((t * 1.5 + k / 3) % 1);
            return <text key={k} x={1010 + k * 60 + ph * 30} y={930 - ph * 60} fontSize={34} fontFamily={letraTitulo} fill="#FFF3A0" stroke={TI} strokeWidth={4} paintOrder="stroke" opacity={1 - ph}>ji</text>;
          })}
        </Camara>
      );
    }}
  </Lienzo>
);

/* ───────────── Escena 7b: "Cuida de mí" (2.ª): le devuelve la bufanda; luego Mochi pesca estrellas con la cola ───────────── */
const E7b: React.FC = () => (
  <Lienzo {...FONDO} desde={T.cuida2}>
    {(t) => {
      const viaja = tw(t, [89.5, 91.5], [0, 1], easeInOut);
      const enVuelo = t > 89.5 && t < 91.5;
      const buf = lerp2([-110, 89], [110, 87], viaja);
      const acomoda = t > 91.5 && t < 93.6;
      // pesca (93.8 → 99.3)
      const pesca = t >= 93.8;
      const baja = tw(t, [93.8, 95.2], [-150, 330], easeOut);
      const pica = t >= 96.4;
      const tira = tw(t, [96.6, 97.6], [0, 1], easeInOut);
      const escapa = tw(t, [97.6, 99.3], [0, 1], easeOut);
      const anzuelo: P2 = [-440 + Math.sin(t * 3) * 6, (t < 96.4 ? baja + Math.sin(t * 4) * 8 : baja - 430 * tira) + (t >= 96.4 && t < 96.6 ? 25 : 0)];
      const punta: P2 = [-255, -30];
      const sedal = `M${punta[0]} ${punta[1]} Q -300 -260 -380 -200 Q ${anzuelo[0]} -150 ${anzuelo[0]} ${anzuelo[1]}`;
      const estrella: P2 = escapa > 0 ? [anzuelo[0] - 420 * escapa + Math.sin(escapa * 12) * 30, anzuelo[1] - 520 * escapa] : anzuelo;
      const sorpresa = t >= 97.6 && t < 98.4;
      const plano = cortes(t, [[88.4, { z: 1.35, cy: 640 }], [93.8, { z: 0.92, cx: 900, cy: 640 }]]);
      return (
        <Camara {...plano}>
          <Cielo />
          <CampoEstrellas t={t} n={100} />
          <EnLaLuna t={t} id="luna7b" rot={Math.sin(t * 0.8) * 2}
            mochi={{
              bufanda: t < 89.5, boca: pesca ? (sorpresa ? "o" : t > 98.4 ? "abierta" : "linea") : "linea", feliz: t > 98.6,
              mira: pesca ? (escapa > 0 ? [-0.6, -0.9] : [-0.9, 0.6]) : [0.9, -0.2], rubor: 0.4,
              brazoDer: enVuelo ? [buf[0] + 110 - 50, buf[1] - 165] : acomoda ? [190 + Math.sin(t * 16) * 10, -80] : [60, -40],
              brazoIzq: enVuelo ? [buf[0] + 110 - 150, buf[1] - 165] : pesca && tira > 0 && tira < 1 ? [-120, -120] : undefined,
              sy: sorpresa ? 1.08 : 1,
            }}
            lumi={{
              bufanda: t >= 91.5, rubor: tw(t, [92, 95], [0, 1]), feliz: t > 93 && !(pica && escapa === 0), mira: pesca ? [-0.9, 0.4] : [-0.9, -0.2], cabeza: t > 93 && !pesca ? -6 : 0,
              bocaAbierta: pica, brazoDer: pica && escapa === 0 ? [140, -160] : undefined, brazoIzq: t > 98.6 ? [-140, -150] : undefined,
            }}
            encima={pesca && (
              <g>
                <path d={sedal} fill="none" stroke="#DFF4FF" strokeWidth={3} opacity={0.9} />
                <path d={`M${anzuelo[0]} ${anzuelo[1]} q0 18 -12 16`} fill="none" stroke={TI} strokeWidth={4} strokeLinecap="round" />
                {pica && <Estrella x={estrella[0]} y={estrella[1] + 18} r={18} rot={t * 200} />}
                {escapa > 0 && escapa < 1 && <line x1={estrella[0]} y1={estrella[1] + 18} x2={estrella[0] + 120} y2={estrella[1] + 160} stroke="#FFF3A0" strokeWidth={6} strokeDasharray="30 18" strokeLinecap="round" />}
              </g>
            )} />
          {enVuelo && (
            <g transform="translate(960 600)">
              <Bufanda x={buf[0]} y={buf[1]} rot={Math.sin(t * 6) * 8} />
            </g>
          )}
        </Camara>
      );
    }}
  </Lienzo>
);

/* ───────────── Escena 7c: "Siembra por mí" (2.ª): constelaciones que cobran vida y saludan ───────────── */
const LUNA_C: P2 = [960, 720];
const E7c: React.FC = () => (
  <Lienzo {...FONDO} desde={T.siembra2}>
    {(t) => {
      const lanzamientos = Array.from({ length: 22 }).map((_, i) => ({ sale: 99.6 + i * 0.4, gato: i % 2 === 0, idx: Math.floor(i / 2) }));
      const llegadas = (gato: boolean) => lanzamientos.filter((l) => l.gato === gato && t > l.sale + 0.6).length;
      const lineas = tw(t, [108.8, 110.4], [0, 1]);
      const ultimo = lanzamientos.filter((l) => t >= l.sale && t < l.sale + 0.4).pop();
      const s = 0.75;
      const pataM: P2 = [LUNA_C[0] - 110 * s, LUNA_C[1] + (165 - 200) * s];
      const pataL: P2 = [LUNA_C[0] + 110 * s, LUNA_C[1] + (165 - 200) * s];
      // juego del espejo: Mochi saluda y el gatito de estrellas lo imita (con retraso)
      const vida = tw(t, [110.4, 111.0], [0, 1]);
      const saludoM = (x: number) => (x > 110.8 && x < 112.4 ? -60 + Math.sin(x * 10) * 30 : 30);
      const saludoL = (x: number) => (x > 111.0 && x < 112.4 ? -120 + Math.sin(x * 10) * 30 : 150);
      const saludaM = t > 110.8;
      const saludaL = t > 111.0;
      return (
        <Camara z={1.0}>
          <Cielo />
          <CampoEstrellas t={t} n={70} />
          <Constelaciones qG={llegadas(true)} qO={llegadas(false)} p={lineas} vida={vida} brazoG={saludoM(t - 0.3)} brazoO={saludoL(t - 0.3)}
            dy={vida * Math.sin(t * 3) * 8} rot={vida * Math.sin(t * 2.4) * 4} />
          {lanzamientos.map((l, i) => {
            const p = (t - l.sale) / 0.6;
            if (p < 0 || p > 1) return null;
            const [x0, y0] = l.gato ? pataM : pataL;
            const [x1, y1] = l.gato ? GATO[l.idx] : OSA[l.idx];
            return <Estrella key={i} x={x0 + (x1 - x0) * easeOut(p)} y={y0 + (y1 - y0) * easeOut(p) - Math.sin(p * Math.PI) * 80} r={10} rot={t * 400} />;
          })}
          <EnLaLuna t={t} id="luna7c" x={LUNA_C[0]} y={LUNA_C[1]} R={330 * s} rot={Math.sin(t * 0.8) * 2}
            mochi={{ boca: "abierta", feliz: t > 111.6, mira: [-0.6, -0.8], brazoIzq: saludaM ? [-150 + Math.sin(t * 10) * 25, -170] : ultimo?.gato ? [-60, -200] : [-58, -30] }}
            lumi={{ bocaAbierta: true, feliz: t > 111.8, mira: [0.6, -0.8], brazoDer: saludaL ? [150 + Math.sin(t * 10) * 25, -170] : ultimo && !ultimo.gato ? [60, -200] : [64, -32] }} />
        </Camara>
      );
    }}
  </Lienzo>
);

/* ───────────── Escena 7d: "Para por fin / ser algo / más que" (2.ª): marcan el ritmo, y las constelaciones también ───────────── */
const E7d: React.FC = () => (
  <Lienzo {...FONDO} desde={T.para2}>
    {(t) => {
      const b = pulso(t, T.la2, 0.75);
      const golpe = Math.sin(b.fase * Math.PI);
      const lado = b.n % 2 === 0 ? 1 : -1;
      const fuerte = t > T.ser2;
      const corte = t > 121.6;
      const agacha = corte ? tw(t, [121.6, 122.1], [0, 1], easeOut) : 0;
      const tiembla = corte ? Math.sin(t * 50) * 2 * tw(t, [123, 124.4], [0, 1]) : 0;
      const piernas = corte ? 0 : lado * golpe;
      const plano = cortes(t, [[112.4, { z: 1.2, cy: 640 }], [T.ser2, { z: 1.5, cy: 620 }], [121.6, { z: tw(t, [121.6, 124.4], [1.2, 1.32]), cy: 640 }]]);
      return (
        <Camara {...plano}>
          <Cielo />
          <CampoEstrellas t={t} n={100} extra={corte ? 0 : (b.fase < 0.2 ? (1 - b.fase / 0.2) * 0.3 : 0)} />
          <Constelaciones vida={1} brazoG={corte ? 30 : -40 + lado * golpe * 40} brazoO={corte ? 150 : -140 - lado * golpe * 40}
            dy={corte ? 0 : -golpe * (fuerte ? 14 : 6)} rot={corte ? 0 : lado * golpe * 5} />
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

/* ───────────── Escena 8: "¡LÁGRIMAS!" (2.ª): baile, con cortes a la colina ───────────── */
const PLANOS_BAILE = ["medio", "medio", "colina", "cerca", "general", "medio", "colina", "general"] as const;
const E8: React.FC = () => (
  <Lienzo {...FONDO} desde={T.la2}>
    {(t) => {
      const x = (t - T.la2) / 0.75;
      const b = pulso(t, T.la2, 0.75);
      const seccion = Math.floor((t - T.la2) / 6);
      const fase = b.fase, faseB = (fase + 0.5) % 1;
      const vaiven = Math.sin(Math.PI * x);
      const golpe = Math.sin(Math.PI * fase);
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
      const plano = PLANOS_BAILE[Math.min(compas, PLANOS_BAILE.length - 1)];
      const pareja = (id: string, props: { x?: number; y?: number; R?: number }) => (
        <EnLaLuna t={t} id={id} rot={8 * vaiven} {...props}
          mochi={{ boca: "abierta", feliz: b.n % 4 < 2, rubor: 0.5, mira: [0.6, -0.2], ...m }}
          lumi={{ bocaAbierta: true, feliz: b.n % 4 >= 2, rubor: 0.5, mira: [-0.6, -0.2], bufanda: true, ...l }} />
      );
      const fugaz = <Fugaz p={((t - T.la2) % 3) / 1.0} x0={compas % 2 ? 300 : 1700} y0={-60 + (compas % 3) * 60} dir={compas % 2 ? -1 : 1} />;

      if (plano === "colina") {
        // abajo, en la colina: el árbol, el búho y las luciérnagas bailan; arriba, la luna con los dos
        return (
          <Camara z={1.35} cx={880} cy={560}>
            <Cielo />
            <CampoEstrellas t={t} n={120} extra={destello} />
            {fugaz}
            {pareja("luna8c", { x: 1330, y: 330, R: 120 })}
            <Colina t={t} luz={1} mece={4 * vaiven} />
            <Buho t={t} estado="baila" mira={[0.6, -0.6]} />
            <Luciernagas t={t} n={14} centro={[900, 620]} radio={380} modo="baile" pulso={destello} semilla={4} />
          </Camara>
        );
      }
      const camara: Plano = plano === "cerca" ? { z: 1.6, cx: 960, cy: 560 } : plano === "general" ? { z: 0.88, cx: 960, cy: 560 } : { z: 1.1, cx: 960, cy: 600 };
      return (
        <Camara {...camara}>
          <Cielo />
          <CampoEstrellas t={t} n={140} extra={destello} x0={-500} ancho={2900} y0={-500} alto={1900} />
          {fugaz}
          <Constelaciones vida={1} brazoG={-90 + 60 * vaiven} brazoO={-90 - 60 * vaiven} dy={-golpe * 30} rot={8 * vaiven} />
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
          {pareja("luna8", { y: 640 })}
        </Camara>
      );
    }}
  </Lienzo>
);

/* ───────────── Escena 9: final (el frasco queda con una sola estrellita, como lamparita) ───────────── */
const E9: React.FC = () => (
  <Lienzo {...FONDO} desde={T.final}
    encima={(t) => <rect x={0} y={0} width={1920} height={1080} fill="#15173F" opacity={tw(t, [151.2, 152.8], [0, 1], easeIn)} />}>
    {(t) => {
      const sienta = t > 147.6;
      const z = tw(t, [147.0, 152.5], [1.3, 0.42], easeInOut);
      const titulo = tw(t, [149.4, 150.2], [0, 1], easeOutBack);
      const deja = tw(t, [146.2, 147.2], [0, 1], easeInOut);
      return (
        <g>
          <Camara z={z} cx={960} cy={600}>
            <Cielo />
            <CampoEstrellas t={t} n={260} x0={-2600} y0={-1600} ancho={7100} alto={4300} />
            <EnLaLuna t={t} id="luna9" y={600} rot={Math.sin(t * 0.7) * 3}
              mochi={{ sentado: sienta, feliz: true, rubor: 0.7, cabeza: sienta ? 14 : 0, x: sienta ? -80 : -110, boca: "linea" }}
              lumi={{ sentado: sienta, feliz: true, rubor: 0.6, bufanda: true, x: sienta ? 90 : 110, brazoDer: deja < 1 ? [120 + 40 * deja, -60 + 60 * deja] : undefined }}
              encima={
                <g>
                  <FrascoEsc f={t * 30} x={235} y={160 - 60 * (1 - deja)} brillo={0.45} rayos={0} corcho s={0.6} />
                  <Estrella x={235} y={165 - 60 * (1 - deja)} r={11} rot={t * 40} luz={0.8 + 0.2 * Math.sin(t * 3)} />
                </g>
              } />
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
