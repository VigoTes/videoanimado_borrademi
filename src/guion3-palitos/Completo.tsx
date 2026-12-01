import { Audio, staticFile, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/GochiHand";
import { azar, easeIn, easeInOut, easeOut, easeOutBack, parpadeo, tw, type P2 } from "../comun/anim";
import { abierta } from "../comun/rudo";
import { pulso, T } from "../comun/tiempos";
import { E5 } from "./Escena5Lagrimas";
import { circuloMano, Garabato, GRAFITO, Hoja, LAPICES, PAPEL, Trazo } from "./hoja";
import { LapizMano, ojoDe, Palito, type PoseP } from "./palitos";
import {
  Arbolito, COLORES, Corazon, ESC, Exclama, Flor, Goma, NubeLapiz, Pajaro, Polvo, Sol, Suelo, SUELO, tiempoDibujo,
} from "./piezas";

const { fontFamily: letraTitulo } = loadFont();

/** Interpola posiciones entre claves [t, valor] con easing, quieto entre claves. */
const ruta = (t: number, claves: [number, number][], e = easeInOut) => {
  if (t <= claves[0][0]) return claves[0][1];
  for (let i = 0; i < claves.length - 1; i++) {
    const [t0, v0] = claves[i], [t1, v1] = claves[i + 1];
    if (t <= t1) return v0 + (v1 - v0) * e(Math.min(1, (t - t0) / Math.max(0.001, t1 - t0)));
  }
  return claves[claves.length - 1][1];
};
/** Saltitos mientras se camina entre claves. */
const saltitos = (t: number, claves: [number, number][], h = 26, vel = 2.6) => {
  for (let i = 0; i < claves.length - 1; i++) {
    const [t0, v0] = claves[i], [t1, v1] = claves[i + 1];
    if (t > t0 && t < t1 && v0 !== v1) return -Math.abs(Math.sin((t - t0) * Math.PI * vel)) * h;
  }
  return 0;
};
const ojosDe = (t: number, semilla: number) => parpadeo(Math.round(t * 30), semilla);

/** Lágrima que salta en arco desde el ojo hasta el suelo. */
const Lagrima: React.FC<{ de: P2; a: P2; p: number; semilla: number }> = ({ de, a, p, semilla }) => {
  if (p <= 0 || p >= 1) return null;
  const x = de[0] + (a[0] - de[0]) * p;
  const y = de[1] + (a[1] - de[1]) * p * p - 140 * Math.sin(Math.PI * p);
  return <path d={circuloMano(x, y, 8, semilla, 0.1)} fill={LAPICES.azul} fillOpacity={0.55} stroke={LAPICES.azul} strokeWidth={3} />;
};

const Mancha: React.FC<{ x: number; r: number; i: number }> = ({ x, r, i }) =>
  r > 0 ? <path d={circuloMano(x, SUELO + 6, r, 300 + i, 0.05)} fill={LAPICES.azul} fillOpacity={0.22} stroke={LAPICES.azul} strokeOpacity={0.5} strokeWidth={3} /> : null;

/* ─────────── Escenas 0–3 (0 → 40.4): intro, "borra de mí", "cuida de mí", "siembra por mí" ─────────── */
const Inicio: React.FC<{ t: number; dibujo: number }> = ({ t, dibujo }) => {
  // Rayita: entra saltando, se acerca a borrar, se sienta, siembra y va a la escalera
  const clavesR: [number, number][] = [[4.4, 2100], [7.0, 1150], [9.2, 1150], [10.0, 960], [16.4, 960], [28.0, 960], [28.8, 700], [30.6, 700], [31.4, 980], [33.0, 980], [33.7, 1060], [38.2, 1060], [39.6, 1150]];
  const rx = ruta(t, clavesR);
  const ry = SUELO + saltitos(t, clavesR, t < 7 ? 50 : 22);
  const sentada = t >= 16.8 && t < 28.0;
  const borrando = t >= 10.2 && t < 14.5;
  const dibujaBufanda = t >= 17 && t < 21.2;
  const sembrando = (t >= 28.8 && t < 30.6) || (t >= 31.4 && t < 33.0);
  const nudo = t < 10.2 ? tw(t, [2.8, 4.3], [0, 1]) : tw(t, [10.2, 14.5], [1, 0.45]);
  const nudoPos: P2 = [840, SUELO - 330];

  const rayita: PoseP = {
    x: rx, y: ry, s: ESC, sentado: sentada, cara: t >= 7.2 && t < 8.8 ? "asombro" : "feliz", ojos: ojosDe(t, 21),
    mira: t < 7.2 ? [-0.8, 0] : t < 10.2 ? [-0.7, -0.7] : borrando ? [-0.8, -0.5] : [-0.9, 0.2],
    brazoI: borrando ? [-110 + 16 * Math.sin(t * 18), 15] : dibujaBufanda ? [-100 + 8 * Math.sin(t * 10), 5] : t >= 21.9 && t < 28 ? [-95, 15] : sembrando ? [-20, -10] : [-25, 15],
    brazoD: t >= 38.6 ? [118, -8] : [25, -10],
    torso: sembrando ? (rx < 830 ? -40 : 40) : 0, cabeza: sembrando ? (rx < 830 ? -15 : 15) : 0,
    rubor: t > 21.9 && t < 28 ? 0.5 : 0,
  };
  const enManoI = borrando || (t > 9.0 && t < 10.2) ? <Goma rot={-30} /> : dibujaBufanda || sembrando ? <LapizMano rot={-140} /> : undefined;

  const llora = t >= 22.3 && t < 27.6;
  const palo: PoseP = {
    x: 830, y: SUELO, s: ESC, sentado: true, torso: 6, ojos: ojosDe(t, 11),
    cabeza: t >= 12.5 && t < 22 ? -5 : 18,
    cara: t < 35 ? "triste" : "neutro",
    mira: t < 12.5 ? [0, 0.7] : t < 16.4 ? [0.5, -0.6] : t < 22 ? [0.8, 0.2] : t < 28 ? [0, 0.6] : t < 38 ? [rx < 830 ? -0.6 : 0.6, 0.6] : [0.8, -0.3],
    pelos: tw(t, [33.7, 36], [0, 0.3]), bufanda: tw(t, [17, 21], [0, 1], easeIn),
    brazoI: [-15, 10], brazoD: [20, 10], rubor: t > 17 && t < 22 ? 0.4 : 0,
  };
  const ojoI = ojoDe(palo, -1), ojoD = ojoDe(palo, 1);
  const manchaR = (x: number, inicio: number) => tw(t, [inicio, inicio + 1.6], [0, 26], easeOut) * (x > 0 ? 1 : 0);

  return (
    <Hoja dibujo={dibujo} luz={0.95} zoom={tw(t, [0, 6], [1.06, 1])}>
      <Suelo p={tw(t, [0.2, 1.6], [0, 1], easeInOut)} />
      <Arbolito p={tw(t, [1.2, 2.6], [0, 1])} />
      <Sol color={0} t={t} dibujado={tw(t, [1.6, 2.6], [0, 1])} tachado={tw(t, [2.6, 3.6], [0, 1])} />
      <Mancha x={700} r={manchaR(700, 23.2)} i={0} />
      <Mancha x={980} r={manchaR(980, 23.8)} i={1} />
      {/* semillitas y brotes */}
      {[700, 980].map((x, i) => t >= (i ? 32.0 : 29.6) && t < 34 && [0, 1, 2].map((k) => <circle key={x + k} cx={x - 12 + k * 12} cy={SUELO - 6} r={3.5} fill={GRAFITO} />))}
      <Flor x={700} tallo={tw(t, [33.9, 36.5], [0, 120], easeOutBack)} abre={0} color="rojo" semilla={10} t={t} />
      <Flor x={980} tallo={tw(t, [34.3, 37], [0, 100], easeOutBack)} abre={0} color="azul" semilla={20} t={t} />
      {t >= 2.4 && <g opacity={t < 2.8 ? 0.5 : 1}><Palito {...palo} semilla={1} /></g>}
      {t >= 2.8 && <Garabato x={nudoPos[0]} y={nudoPos[1]} r={85} semilla={5} giro={t * 25} quedan={nudo} fantasma={t >= 10.2} />}
      <Polvo x={nudoPos[0]} y={nudoPos[1]} t={t} activo={borrando ? 1 : t >= 14.5 ? tw(t, [14.5, 15.5], [1, 0]) : 0} />
      {t >= 4.4 && <Palito {...rayita} rayita semilla={2} enManoI={enManoI} enMano={t >= 38.6 ? <LapizMano rot={-130} /> : undefined} />}
      {t >= 7.2 && t < 8.8 && <Exclama x={rx + 70} y={ry - 430} s={1.3} />}
      {/* lágrimas: saltan en arco y corren la tinta del suelo */}
      {llora && Array.from({ length: 5 }).map((_, k) => {
        const t0 = 22.3 + k * 1.0;
        const izq = k % 2 === 0;
        return <Lagrima key={k} de={izq ? ojoI : ojoD} a={[izq ? 700 : 980, SUELO]} p={(t - t0) / 0.9} semilla={600 + k} />;
      })}
    </Hoja>
  );
};

/* ─────────── Escena 6 (59.15 → 76.4): interludio, vuelan y Rayita les dibuja cosas ─────────── */
const Vuelo: React.FC<{ t: number; dibujo: number }> = ({ t, dibujo }) => {
  const s = (t - T.interludio) * 170;
  const bob = Math.sin(t * 2.4) * 14;
  const nube: P2 = [920, 700];
  const posa = tw(t, [64, 64.8], [0, 1], easeOut);
  // Palo: vuela → se sienta en la nube → salta al columpio → vuelve a la nube
  const enColumpio = t >= 68.6 && t < 72.4;
  const saltoA = tw(t, [68, 68.6], [0, 1], easeInOut);
  const saltoB = tw(t, [72.4, 73.2], [0, 1], easeInOut);
  const pivote: P2 = [1340, 150];
  const vaiven = enColumpio ? 22 * Math.sin((t - 68.6) * 2.6) * tw(t, [68.6, 69.4], [0, 1]) : 0;
  const yVuelo = 620 + bob;
  const ySentado = 665;
  let paloX = 800, paloY = yVuelo + (ySentado - yVuelo) * posa;
  if (t >= 68 && t < 68.6) { paloX = 800 + (1340 - 800) * saltoA; paloY = ySentado - 160 * Math.sin(Math.PI * saltoA) + (560 - ySentado) * saltoA; }
  if (t >= 72.4) { paloX = 1340 + (790 - 1340) * saltoB; paloY = 560 - 180 * Math.sin(Math.PI * saltoB) + (ySentado - 560) * saltoB; }
  const sentadoP = posa > 0.6 && !(t >= 68 && t < 68.6) && !(t >= 72.4 && t < 73.2);
  const dibujando = (t >= 61 && t < 64) || (t >= 65 && t < 68) || (t >= 69 && t < 71);
  const objetivo: P2 = t < 64 ? [nube[0] - 200 + 400 * tw(t, [61, 64], [0, 1]), nube[1] - 60] : t < 68 ? [1340, 300] : [700, 380];

  const rayY = yVuelo - 10 + (ySentado - yVuelo + 10) * posa;
  const rayita: PoseP = {
    x: 1000, y: rayY, s: ESC, sentado: posa > 0.6, cara: "feliz", ojos: ojosDe(t, 21), mira: dibujando ? [objetivo[0] > 1000 ? 0.7 : -0.7, -0.4] : [-0.8, 0],
    brazoI: dibujando && objetivo[0] < 1000 ? [-120 + 10 * Math.sin(t * 9), -10] : [-60, 10],
    brazoD: dibujando && objetivo[0] >= 1000 ? [140 + 10 * Math.sin(t * 9), -10] : [40, 10],
    piernaI: posa < 0.6 ? [-25, 35] : undefined, piernaD: posa < 0.6 ? [20, 25] : undefined,
    rubor: t > 73 ? 0.6 : 0.3, florPelo: 0,
  };
  const palo: PoseP = {
    x: paloX, y: paloY, s: ESC, sentado: sentadoP || enColumpio, cara: t >= 68 && t < 73.2 ? "grito" : "feliz", ojos: ojosDe(t, 11),
    mira: enColumpio ? [-0.6, -0.2] : [0.8, -0.2], pelos: 1, bufanda: 1,
    brazoI: enColumpio ? [-160, 0] : posa < 0.6 ? [-120, -10] : [-30, 10], brazoD: enColumpio ? [160, 0] : posa < 0.6 ? [80, -10] : [40, 10],
    piernaI: posa < 0.6 ? [-20, 30] : undefined, piernaD: posa < 0.6 ? [15, 25] : undefined,
    rubor: t > 73 ? 0.6 : 0,
  };
  const corazon = tw(t, [71, 72.4], [0.5, 1.7], easeOutBack);
  const corazonPos: P2 = [640, 330 + Math.sin(t * 1.8) * 12 - tw(t, [71, 76], [0, 40])];

  return (
    <Hoja dibujo={dibujo}>
      {/* borde del cuaderno con su espiral, que se va quedando atrás */}
      {(() => {
        const bx = 240 - s * 1.3;
        if (bx < -120) return null;
        return (
          <g>
            <rect x={-300} y={-100} width={bx + 300} height={1300} fill="#6E5A44" />
            {Array.from({ length: 16 }).map((_, i) => (
              <g key={i}>
                <circle cx={bx + 28} cy={20 + i * 72} r={9} fill="#5A4A38" />
                <path d={`M${bx + 30} ${16 + i * 72} C${bx - 30} ${-4 + i * 72} ${bx - 40} ${44 + i * 72} ${bx + 2} ${40 + i * 72}`} fill="none" stroke="#9AA0A6" strokeWidth={7} strokeLinecap="round" />
              </g>
            ))}
          </g>
        );
      })()}
      {/* garabatos del paisaje que pasa: nubecitas, pájaros, espirales */}
      {Array.from({ length: 10 }).map((_, i) => {
        const ancho = 2600;
        const x = ((((i * 290 + 300 - s * (0.6 + (i % 3) * 0.2)) % ancho) + ancho) % ancho) - 300;
        const y = 120 + azar(i + 3) * 760;
        return i % 3 === 0 ? <NubeLapiz key={i} x={x} y={y} w={150 + azar(i) * 80} />
          : i % 3 === 1 ? <Pajaro key={i} x={x} y={y} t={t + i} s={0.9} />
            : <Trazo key={i} d={abierta(Array.from({ length: 9 }).map((_, j) => [x + Math.cos(j * 0.9) * (6 + j * 5), y + Math.sin(j * 0.9) * (6 + j * 5)] as P2))} c={LAPICES[COLORES[i % 6]]} w={5} />;
      })}
      {/* lo que dibuja Rayita: la nube, el columpio y el corazón-globo */}
      <NubeLapiz x={nube[0]} y={nube[1]} w={540} p={tw(t, [61, 64], [0, 1])} color={t >= 64 ? "azul" : undefined} />
      {t >= 65 && (
        <g>
          <NubeLapiz x={pivote[0]} y={pivote[1] - 30} w={320} p={tw(t, [65, 66.3], [0, 1])} color={t >= 66.3 ? "rosa" : undefined} />
          <g transform={`rotate(${vaiven} ${pivote[0]} ${pivote[1]})`}>
            {[-70, 70].map((dx) => <Trazo key={dx} d={`M${pivote[0] + dx} ${pivote[1]} L${pivote[0] + dx} 570`} dash={tw(t, [66.3, 67.5], [0, 1])} w={4.5} />)}
            {t >= 67.5 && <path d={`M${pivote[0] - 90} 566 L${pivote[0] + 90} 566 L${pivote[0] + 86} 584 L${pivote[0] - 86} 584 Z`} fill="url(#lapiz-naranja)" stroke={GRAFITO} strokeWidth={4.5} />}
            {enColumpio && <Palito {...palo} x={pivote[0]} y={566} semilla={1} />}
          </g>
        </g>
      )}
      {t >= 69 && (
        <g>
          <Trazo d={abierta([[corazonPos[0], corazonPos[1] + 26 * corazon], [corazonPos[0] + 40, corazonPos[1] + 150], [nube[0] - 230, nube[1] - 40]])} w={3} dash={tw(t, [69, 70], [0, 1])} />
          {t >= 70 && <Corazon x={corazonPos[0]} y={corazonPos[1]} s={corazon * 2.2} c="rojo" relleno={t >= 71} />}
        </g>
      )}
      {!enColumpio && <Palito {...palo} semilla={1} />}
      <Palito {...rayita} rayita semilla={2} enManoI={dibujando && objetivo[0] < 1000 ? <LapizMano rot={-110} /> : undefined} enMano={dibujando && objetivo[0] >= 1000 ? <LapizMano rot={-200} /> : undefined} />
      {/* rayitas de viento */}
      {[0, 1, 2].map((k) => {
        const x = 1700 - ((s * 2 + k * 600) % 1900);
        return <Trazo key={k} d={`M${x} ${300 + k * 220} L${x + 90} ${300 + k * 220}`} w={3.5} op={0.6} />;
      })}
    </Hoja>
  );
};

/* ─────────── El jardín (escenas 7, 8 y 9) ─────────── */
const FLORES_FIJAS = [120, 470, 640, 1420, 1600, 1800];
const Jardin: React.FC<{ t: number; jardin: number; baila?: number; salta?: number }> = ({ t, jardin, baila = 0, salta = 0 }) => (
  <g>
    <Suelo />
    <Arbolito color x={300} />
    <Sol color={1} t={t} salta={salta} />
    {/* la nube con el corazón-globo, que quedó en el cielo */}
    <NubeLapiz x={560} y={220} w={300} color="azul" />
    <Trazo d={abierta([[720, 280], [700, 200], [760, 120]])} w={3} />
    <Corazon x={760} y={110 + Math.sin(t * 1.8) * 10} s={2.4} c="rojo" />
    {FLORES_FIJAS.map((x, i) => <Flor key={x} x={x} tallo={150 + azar(i) * 120} abre={1} color={COLORES[i % 6]} semilla={40 + i * 10} t={t} baila={baila * (i % 2 ? 1 : -1)} />)}
    {/* pasto de colores que tapa el suelo */}
    {Array.from({ length: 70 }).map((_, i) => {
      const a = tw(jardin, [i / 90, i / 90 + 0.25], [0, 1], easeOutBack);
      if (a <= 0) return null;
      const x = 10 + i * 27.5;
      return <Trazo key={i} d={`M${x} ${SUELO + 4} L${x + 6 + baila * 10} ${SUELO - (24 + azar(i) * 26) * a}`} c={LAPICES.verde} w={4} />;
    })}
  </g>
);
const FloresJardin: React.FC<{ t: number; jardin: number; baila?: number }> = ({ t, jardin, baila = 0 }) => (
  <g>
    {Array.from({ length: 13 }).map((_, i) => {
      const a = tw(jardin, [i / 16, i / 16 + 0.35], [0, 1], easeOutBack);
      const x = 60 + i * 150 + (azar(i + 30) - 0.5) * 50;
      return <Flor key={i} x={x} tallo={(40 + azar(i + 7) * 50) * a} abre={0.45 * a} color={COLORES[(i + 2) % 6]} semilla={200 + i * 10} t={t} baila={baila * (i % 2 ? -1 : 1)} />;
    })}
  </g>
);

/* ─────────── Escena 7 (76.4 → 124.4): "ya estoy bien", ahora Palo tiene el lápiz ─────────── */
const SegundaParte: React.FC<{ t: number; dibujo: number; tr: number }> = ({ t, dibujo, tr }) => {
  const aterriza = tw(t, [76.4, 77.2], [0, 1], easeIn);
  const yCae = SUELO - 700 * (1 - aterriza);
  const squash = t >= 77.2 && t < 77.6 ? 0.82 : 1;
  const clavesP: [number, number][] = [[76.4, 850], [81.0, 850], [82.2, 960], [92.6, 960], [93.4, 860], [112.0, 860]];
  const px = ruta(t, clavesP);
  const garabatoY = ruta(t, [[77.0, -120], [78.6, SUELO - 440]], easeOutBack);
  const borra = t >= 82.4 && t < 86;
  const dibujaFlor = t >= 88.8 && t < 92.2;
  const rie = t >= 86 && t < 88.4 ? -Math.abs(Math.sin((t - 86) * Math.PI * 3)) * 22 : 0;
  const siembra = t >= 99.5 && t < 103.5;
  const manos = t >= 112.4;
  const jardin = tw(t, [105.9, 110.5], [0, 1]);
  const pareja = t >= 94.2 && t < 99.3;

  const palo: PoseP = {
    x: px, y: (t < 77.2 ? yCae : SUELO) + rie + saltitos(t, clavesP, 18), s: ESC, sy: squash, sx: 2 - squash, bufanda: 1, pelos: 1, ojos: ojosDe(t, 11),
    cara: t >= 80 && t < 82.2 ? "asombro" : borra ? "neutro" : "feliz", rubor: pareja ? 0.6 : 0.3,
    mira: t < 80 ? [0.4, -0.2] : borra || dibujaFlor ? [0.6, -0.8] : manos && t >= 118.2 ? [0, 0.1] : [0.8, 0],
    brazoD: borra ? [154 + 12 * Math.sin(t * 18), 0] : dibujaFlor ? [150 + 6 * Math.sin(t * 10), -5] : manos ? [80, -10] : siembra ? [20, -10] : [25, -10],
    brazoI: t < 77.2 ? [-150, 0] : [-25, 15],
    torso: siembra ? -40 : manos && t >= 121.4 ? -4 : 0, cabeza: siembra ? -15 : pareja ? 12 : 0,
  };
  const rayita: PoseP = {
    x: 1080, y: (t < 77.2 ? yCae + 20 : SUELO) + rie, s: ESC, sy: squash, sx: 2 - squash, ojos: ojosDe(t, 21),
    cara: t >= 78.6 && t < 86 ? "triste" : "feliz", rubor: pareja ? 1 : dibujaFlor ? 0.5 : 0.2,
    mira: t >= 78.6 && t < 82.2 ? [0, -0.8] : manos && t >= 118.2 ? [0, 0.1] : [-0.8, 0],
    cabeza: t >= 78.6 && t < 86 ? 12 : pareja ? -12 : 0,
    brazoI: manos ? [-75, 5] : t < 77.2 ? [-150, 0] : [-25, 15], brazoD: t < 77.2 ? [150, 0] : [25, -10],
    torso: siembra ? 40 : 0, florPelo: tw(t, [89.2, 92.2], [0, 1], easeOutBack),
  };
  const hueco = (t >= 79.4 && t < 82.4) || borra;

  return (
    <Hoja dibujo={dibujo} zoom={t >= 121.6 ? tw(tr, [121.6, 124.4], [1, 1.06]) : 1} centro={[960, 600]}>
      <Jardin t={t} jardin={jardin} />
      {/* semillas */}
      {siembra && [600, 720, 1200, 1320, 1500].map((x, i) => t > 99.8 + i * 0.6 && <circle key={x} cx={x} cy={SUELO - 6} r={4} fill={GRAFITO} />)}
      <Palito {...palo} semilla={1} enMano={borra ? <Goma rot={150} /> : dibujaFlor ? <LapizMano rot={-200} /> : hueco ? <Goma rot={160} s={0.9} /> : undefined} />
      <Palito {...rayita} rayita semilla={2} />
      {/* el garabatito que le cae a Rayita, y Palo se lo borra */}
      {t >= 77 && <Garabato x={1095} y={garabatoY} r={48} semilla={33} giro={t * 40} quedan={t < 82.4 ? 1 : tw(t, [82.4, 86], [1, 0])} />}
      <Polvo x={1095} y={SUELO - 440} t={t} activo={borra ? 1 : tw(t, [86, 87], [1, 0]) * (t >= 86 ? 1 : 0)} />
      {t >= 80 && t < 81.6 && <Exclama x={px - 60} y={SUELO - 470} s={1.3} />}
      {/* corazoncitos que suben */}
      {pareja && [0, 1, 2, 3].map((k) => {
        const ph = ((t - 94.2 + k * 1.1) % 4.4) / 4.4;
        return <Corazon key={k} x={970 + Math.sin(ph * 8 + k) * 30} y={SUELO - 420 - ph * 300} s={0.9 + k * 0.1} c={k % 2 ? "rosa" : "rojo"} />;
      })}
      <FloresJardin t={t} jardin={jardin} />
      {manos && <path d={circuloMano((px + 1080) / 2 + 10, SUELO - 175, 12, 900, 0.1)} fill="none" stroke={GRAFITO} strokeWidth={4} />}
    </Hoja>
  );
};

/* ─────────── Escena 8 (124.4 → 146): ¡LÁGRIMAS! (2.ª), el baile ─────────── */
const Baile: React.FC<{ t: number; dibujo: number }> = ({ t, dibujo }) => {
  const b = pulso(t, T.la2, 0.75);
  const x = (t - T.la2) / 0.75;
  const seccion = Math.min(3, Math.floor((t - T.la2) / 6));
  const fase = b.fase;
  const vaiven = Math.sin(Math.PI * x);
  const salto = Math.sin(Math.PI * fase);
  const aterriza = fase < 0.15 ? 0.85 : 1;
  const golpe = Math.max(0, 1 - fase * 3);
  const caras: ["feliz" | "grito", "feliz" | "grito"] = b.n % 4 < 2 ? ["grito", "feliz"] : ["feliz", "grito"];
  let p: Partial<PoseP> = {}, r: Partial<PoseP> = {};
  if (seccion === 0) {
    const arriba = b.n % 2 === 0;
    p = { y: SUELO - (arriba ? 80 * salto : 0), sy: arriba ? 1 : aterriza, brazoI: [-150, 0], brazoD: [150, 0], piernaI: arriba ? [-30, 40] : undefined, piernaD: arriba ? [30, -40] : undefined };
    r = { y: SUELO - (!arriba ? 80 * salto : 0), sy: !arriba ? 1 : aterriza, brazoI: [-150, 0], brazoD: [150, 0], piernaI: !arriba ? [-30, 40] : undefined, piernaD: !arriba ? [30, -40] : undefined };
  } else if (seccion === 1) {
    const cruza = b.n % 2 === 1;
    const ola = (d: number) => [d * (95 + 35 * Math.sin(2 * Math.PI * (x / 2) + d)), d * 40 * Math.sin(2 * Math.PI * (x / 2) + 1 + d)] as [number, number];
    p = { y: SUELO - 15 * salto, brazoI: ola(-1), brazoD: ola(1), piernaI: cruza ? [18, 0] : [-12, 0], piernaD: cruza ? [-18, 0] : [12, 0] };
    r = { y: SUELO - 15 * salto, brazoI: ola(-1), brazoD: ola(1), piernaI: cruza ? [18, 0] : [-12, 0], piernaD: cruza ? [-18, 0] : [12, 0] };
  } else if (seccion === 2) {
    const gira = b.n % 2 === 1 ? Math.cos(2 * Math.PI * fase) : 1;
    p = { y: SUELO - 30 * salto, sx: gira, brazoI: [-120, -20], brazoD: [120, 20] };
    r = { y: SUELO - 30 * salto, sx: gira, brazoI: [-120, -20], brazoD: [120, 20] };
  } else {
    const arriba = b.n % 2 === 0;
    p = { x: 830 + 50 * vaiven, y: SUELO - 12 * salto, torso: 8 * vaiven, brazoI: arriba ? [-160, 0] : [-40, 20], brazoD: arriba ? [40, -20] : [160, 0] };
    r = { x: 1090 + 50 * vaiven, y: SUELO - 12 * salto, torso: 8 * vaiven, brazoI: arriba ? [-40, 20] : [-160, 0], brazoD: arriba ? [160, 0] : [40, -20] };
  }
  const pl = t - T.la2;
  const bailaFlor = 0.6 * vaiven;
  const voces = [130.0, 131.0, 136.0, 142.0];
  return (
    <Hoja dibujo={dibujo} zoom={1 + 0.06 * Math.exp(-pl * 2.5) + 0.012 * golpe} centro={[960, 600]} sacudir={pl < 0.2 ? 14 : 0}>
      <Jardin t={t} jardin={1} baila={bailaFlor} salta={golpe} />
      <Palito x={830} s={ESC} bufanda={1} pelos={1} cara={caras[0]} rubor={0.6} mira={[0.5, -0.3]} ojos={ojosDe(t, 11)} {...p} y={p.y ?? SUELO} semilla={1} />
      <Palito x={1090} s={ESC} florPelo={1} cara={caras[1]} rubor={0.6} mira={[-0.5, -0.3]} ojos={ojosDe(t, 21)} {...r} y={r.y ?? SUELO} rayita semilla={2} />
      <FloresJardin t={t} jardin={1} baila={-bailaFlor} />
      {/* confeti de rayitas en el LÁ */}
      {pl < 5 && Array.from({ length: 70 }).map((_, i) => {
        const a = azar(i) * Math.PI * 2;
        const v = 500 + azar(i + 1) * 900;
        const q = tw(pl, [0, 0.6], [0, 1], easeOut);
        const cx = 960 + Math.cos(a) * v * q + Math.sin(pl * 3 + i) * 20;
        const cy = 520 + Math.sin(a) * v * 0.6 * q + Math.max(0, pl - 0.4) * 160;
        const rot = i * 40 + pl * 300;
        return <Trazo key={i} d={`M${cx} ${cy} l${Math.cos(rot) * 20} ${Math.sin(rot) * 20}`} c={LAPICES[COLORES[i % 6]]} w={8} op={1 - pl / 5} />;
      })}
      {/* un pájaro cruza en cada voz suelta */}
      {voces.map((v, k) => {
        const q = (t - v) / 2.8;
        return q > 0 && q < 1 && <Pajaro key={v} x={-100 + q * 2100} y={260 + k * 70 - Math.sin(q * Math.PI) * 60} t={t + k} s={1.2} />;
      })}
    </Hoja>
  );
};

/* ─────────── Escena 9 (146 → fin): se aleja, el cuaderno se cierra ─────────── */
const Final: React.FC<{ t: number; dibujo: number }> = ({ t, dibujo }) => {
  const zoom = tw(t, [146, 149], [1, 0.42], easeInOut);
  const mano = t < 149.4 ? tw(t, [148.4, 149.4], [0, 1], easeOut) : tw(t, [149.6, 150.4], [1, 0], easeIn);
  const lapizSuelto = t >= 149.4;
  const tapa = tw(t, [150.4, 151.4], [0, 1], easeInOut);
  const blanco = tw(t, [151.5, 151.9], [0, 1]);
  const titulo = tw(t, [151.9, 152.5], [0, 1], easeOut);
  // la mano (de palito, solo el contorno) en coordenadas de pantalla
  const hx = 2250 - 700 * mano, hy = 1250 - 420 * mano;
  const encima = (
    <g>
      {lapizSuelto && <g transform="translate(1290 760) rotate(-70) scale(1.3)"><LapizMano rot={0} /></g>}
      {mano > 0 && (
        <g filter="url(#hervir3)">
          <Trazo d={`M${hx + 40} ${hy - 40} L${hx + 700} ${hy + 300}`} w={6} />
          <Trazo d={`M${hx + 10} ${hy + 50} L${hx + 650} ${hy + 400}`} w={6} />
          <path d={circuloMano(hx, hy, 70, 1200)} fill={PAPEL} stroke={GRAFITO} strokeWidth={6} />
          {[0, 1, 2, 3].map((k) => <Trazo key={k} d={`M${hx - 40 + k * 10} ${hy - 50 + k * 8} L${hx - 110 + k * 8} ${hy - 110 + k * 30}`} w={6} />)}
          {!lapizSuelto && <g transform={`translate(${hx - 120} ${hy - 90}) rotate(-70) scale(1.3)`}><LapizMano rot={0} /></g>}
        </g>
      )}
      {blanco > 0 && <rect width={1920} height={1080} fill={PAPEL} opacity={blanco} />}
      {titulo > 0 && (
        <g opacity={titulo} filter="url(#hervir3)">
          <text x={960} y={560} textAnchor="middle" fontFamily={letraTitulo} fontSize={150} fill={GRAFITO}>Borra de mí</text>
          <Corazon x={1390} y={420} s={1.4 * titulo} c="rojo" />
        </g>
      )}
    </g>
  );
  const ola = Math.sin(t * 9) * 25;
  return (
    <Hoja dibujo={dibujo} zoom={zoom} encima={encima}>
      <Jardin t={t} jardin={1} />
      <Palito x={830} y={SUELO} s={ESC} bufanda={1} pelos={1} cara="feliz" rubor={0.6} mira={[0.2, 0.2]} ojos={ojosDe(t, 11)} brazoD={[150 + ola, 10]} brazoI={[-25, 15]} semilla={1} />
      <Palito x={1090} y={SUELO} s={ESC} florPelo={1} cara="feliz" rubor={0.6} mira={[-0.2, 0.2]} ojos={ojosDe(t, 21)} brazoI={[-150 - ola, -10]} brazoD={[25, -10]} rayita semilla={2} />
      <FloresJardin t={t} jardin={1} />
      {/* espiral del cuaderno en el borde izquierdo */}
      {Array.from({ length: 16 }).map((_, i) => (
        <g key={i}>
          <circle cx={-22} cy={0 + i * 72} r={10} fill="#5A4A38" />
          <path d={`M${-20} ${-4 + i * 72} C${-80} ${-24 + i * 72} ${-90} ${24 + i * 72} ${-48} ${20 + i * 72}`} fill="none" stroke="#9AA0A6" strokeWidth={8} strokeLinecap="round" />
        </g>
      ))}
      {/* la tapa del cuaderno se cierra desde el lomo */}
      {tapa > 0 && (
        <g>
          <rect x={-60} y={-60} width={2040 * tapa} height={1200} fill="#B8875A" stroke={GRAFITO} strokeWidth={8} />
          <rect x={-60} y={-60} width={2040 * tapa} height={1200} fill="url(#lapiz-naranja)" opacity={0.35} />
        </g>
      )}
    </Hoja>
  );
};

/** Guion 3 completo, sincronizado con la canción. */
export const Guion3Completo: React.FC = () => {
  const frame = useCurrentFrame();
  const { t, dibujo } = tiempoDibujo(frame);
  const tr = frame / 30;
  let escena: React.ReactNode;
  if (t < T.para1) escena = <Inicio t={t} dibujo={dibujo} />;
  else if (t < T.interludio) escena = <E5 t={t} dibujo={dibujo} />;
  else if (t < T.borra2) escena = <Vuelo t={t} dibujo={dibujo} />;
  else if (tr < T.la2) escena = <SegundaParte t={t} dibujo={dibujo} tr={tr} />;
  else if (t < T.final) escena = <Baile t={t} dibujo={dibujo} />;
  else escena = <Final t={t} dibujo={dibujo} />;
  return (
    <>
      <Audio src={staticFile("audio/borrademi.mp3")} />
      {escena}
    </>
  );
};
