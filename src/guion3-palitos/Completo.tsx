import { Audio, staticFile, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/GochiHand";
import { azar, easeIn, easeInOut, easeOut, easeOutBack, parpadeo, tw, type P2 } from "../comun/anim";
import { abierta } from "../comun/rudo";
import { pulso, T } from "../comun/tiempos";
import { E5 } from "./Escena5Lagrimas";
import { circuloMano, Garabato, GRAFITO, Hoja, LAPICES, PAPEL, Trazo } from "./hoja";
import { LapizMano, ojoDe, Palito, type PoseP } from "./palitos";
import {
  Arcoiris, Avion, Chorrito, DibujitosMargen, Garabatito, Gusanito, Mano, Papeleria, PasePagina, pathCorazon, puntoCorazon, Regadera, Taza,
} from "./extras";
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

/** Cortes de cámara de la hoja: primeros planos centrados en un punto. */
type PlanoH = { zoom: number; foco?: P2 };
const cortesH = (t: number, lista: [number, PlanoH][]): PlanoH => {
  let p = lista[0][1];
  for (const [t0, pl] of lista) if (t >= t0) p = pl;
  return p;
};
const camaraH = (pl: PlanoH) => (pl.foco ? { zoom: pl.zoom, centro: pl.foco, aPantalla: [960, 540] as P2 } : { zoom: pl.zoom });

/* ─────────── Escenas 0–3 (0 → 40.4): intro, "borra de mí", "cuida de mí", "siembra por mí" ─────────── */
const Inicio: React.FC<{ t: number; dibujo: number }> = ({ t, dibujo }) => {
  // Rayita: entra saltando, borra, se sienta, siembra, riega y va a la escalera
  const clavesR: [number, number][] = [[4.4, 2100], [7.0, 1150], [9.2, 1150], [10.0, 960], [16.4, 960], [28.0, 960], [28.8, 700], [30.6, 700], [31.4, 980], [33.0, 980], [33.4, 1120], [38.2, 1120], [39.6, 1150]];
  const rx = ruta(t, clavesR);
  const ry = SUELO + saltitos(t, clavesR, t < 7 ? 50 : 22);
  const sentada = t >= 16.8 && t < 28.0;
  const borrando = t >= 10.2 && t < 14.6;
  const fuerte = t >= 12.0;
  const sopla = t >= 14.7 && t < 15.4;
  const dibujaBufanda = t >= 17 && t < 21.2;
  const dibujaTaza = t >= 25.6 && t < 26.4;
  const sembrando = (t >= 28.8 && t < 30.6) || (t >= 31.4 && t < 33.0);
  const riega = t >= 33.7 && t < 35.4;
  // el nudo: se dibuja, resiste el primer intento (se escapa y vuelve a crecer) y luego cede
  const nudo = t < 10.2 ? tw(t, [2.8, 4.3], [0, 1]) : t < 11.4 ? tw(t, [10.2, 11.4], [1, 0.75]) : t < 12.0 ? tw(t, [11.4, 12.0], [0.75, 1]) : tw(t, [12.0, 14.6], [1, 0.45]);
  const esquiva = t >= 11.4 && t < 12.0 ? Math.sin(((t - 11.4) / 0.6) * Math.PI) * 70 : 0;
  const nudoPos: P2 = [840 + esquiva, SUELO - 330];

  const rayita: PoseP = {
    x: rx, y: ry, s: ESC, sentado: sentada, ojos: ojosDe(t, 21),
    cara: (t >= 7.2 && t < 8.8) || (t >= 11.4 && t < 12.2) || sopla ? "asombro" : "feliz",
    mira: t < 7.2 ? [-0.8, 0] : t < 10.2 ? [-0.7, -0.7] : borrando || sopla ? [-0.8, -0.5] : riega ? [-0.8, 0.8] : [-0.9, 0.2],
    brazoI: borrando ? [-110 + (fuerte ? 22 : 14) * Math.sin(t * (fuerte ? 30 : 18)), 15] : dibujaBufanda ? [-100 + 8 * Math.sin(t * 10), 5] : dibujaTaza ? [-80 + 8 * Math.sin(t * 12), 20]
      : t >= 21.9 && t < 25.6 ? [-95, 15] : sembrando ? [-20, -10] : riega ? [-60, 10] : [-25, 15],
    brazoD: t >= 38.6 ? [118, -8] : [25, -10],
    torso: sembrando ? (rx < 830 ? -40 : 40) : riega ? -10 : 0, cabeza: sembrando ? (rx < 830 ? -15 : 15) : 0,
    rubor: t > 21.9 && t < 28 ? 0.5 : 0,
  };
  const enManoI = borrando || (t > 9.0 && t < 10.2) ? <Goma rot={-30} /> : dibujaBufanda || sembrando || dibujaTaza ? <LapizMano rot={-140} />
    : riega || (t >= 33.0 && t < 33.7) ? <Regadera rot={-10} /> : undefined;

  const llora = t >= 22.3 && t < 26.2;
  const conTaza = t >= 26.4 && t < 28.2;
  const palo: PoseP = {
    x: 830, y: SUELO, s: ESC, sentado: true, torso: 6, ojos: ojosDe(t, 11),
    cabeza: t >= 12.5 && t < 22 ? -5 : conTaza ? 4 : 18,
    cara: t < 35 ? (conTaza ? "neutro" : "triste") : "neutro",
    mira: t < 12.5 ? [0, 0.7] : t < 16.4 ? [0.5, -0.6] : t < 22 ? [0.8, 0.2] : conTaza ? [0.6, 0.5] : t < 28 ? [0, 0.6] : t < 38 ? [rx < 830 ? -0.6 : 0.6, 0.6] : [0.8, -0.3],
    pelos: tw(t, [33.7, 36], [0, 0.3]), bufanda: tw(t, [17, 21], [0, 1], easeIn),
    brazoI: [-15, 10], brazoD: conTaza ? [70, -30] : [20, 10], rubor: (t > 17 && t < 22) || conTaza ? 0.5 : 0,
  };
  const ojoI = ojoDe(palo, -1), ojoD = ojoDe(palo, 1);
  const manchaR = (x: number, inicio: number) => tw(t, [inicio, inicio + 1.6], [0, 26], easeOut) * (x > 0 ? 1 : 0);

  // Garabatito: nace de un pedacito del nudo y ya no se separa de ellos
  const nace = tw(t, [15.0, 15.8], [0, 1], easeIn);
  const clavesG: [number, number][] = [[15.8, 740], [26.0, 740], [26.6, 790], [28.0, 790], [28.8, 610], [30.6, 610], [31.4, 890], [33.0, 890], [33.6, 920], [38.2, 920], [39.2, 750]];
  const gx = t < 15.8 ? nudoPos[0] + (740 - nudoPos[0]) * nace : ruta(t, clavesG);
  const gy = t < 15.8 ? nudoPos[1] + (SUELO - nudoPos[1]) * nace : SUELO;
  const gSalto = saltitos(t, clavesG, 30, 3) * -1 + (t >= 34.5 && t < 35.5 ? Math.abs(Math.sin((t - 34.5) * Math.PI * 2)) * 40 : 0);
  const gCara = t < 16.0 ? "dormido" : (t >= 22.3 && t < 26.2) ? "asombro" : t >= 26.6 && t < 28 ? "dormido" : "feliz";
  const gMira = t < 22 ? 0.6 : t < 26.2 ? 0.3 : sembrando ? (rx < gx ? -1 : 1) : 0.5;

  // la mano del dibujante: dibuja el suelo, el sol y lo tacha, y se va
  const manoP: P2 | null = t < 0.2 ? null : t < 1.6 ? [-40 + 2020 * tw(t, [0.2, 1.6], [0, 1], easeInOut), SUELO] : t < 2.6 ? [1650 + Math.cos(t * 6.3) * 62, 180 + Math.sin(t * 6.3) * 62]
    : t < 3.6 ? [1600 + ((t * 7) % 1) * 120, 240 - ((t * 7) % 1) * 140] : t < 4.3 ? [1700 + tw(t, [3.6, 4.3], [0, 1], easeIn) * 900, 260 + tw(t, [3.6, 4.3], [0, 1], easeIn) * 900] : null;

  const plano = cortesH(t, [
    [0, { zoom: tw(t, [0, 6], [1.06, 1]) }],
    [10.2, { zoom: 1.6, foco: [880, 560] }], [15.0, { zoom: 1 }],
    [17.0, { zoom: 1.8, foco: [860, 650] }], [21.2, { zoom: 1 }],
    [25.6, { zoom: 1.7, foco: [880, 700] }], [28.2, { zoom: 1 }],
    [33.6, { zoom: 1.5, foco: [1010, 700] }], [35.6, { zoom: 1 }],
  ]);

  return (
    <Hoja dibujo={dibujo} luz={0.95} {...camaraH(plano)}>
      <Papeleria />
      <DibujitosMargen t={t} vida={0} />
      <Suelo p={tw(t, [0.2, 1.6], [0, 1], easeInOut)} />
      <Arbolito p={tw(t, [1.2, 2.6], [0, 1])} />
      <Sol color={0} t={t} dibujado={tw(t, [1.6, 2.6], [0, 1])} tachado={tw(t, [2.6, 3.6], [0, 1])} />
      <Mancha x={700} r={manchaR(700, 23.2)} i={0} />
      <Mancha x={980} r={manchaR(980, 23.8)} i={1} />
      {/* semillitas y brotes */}
      {[700, 980].map((x, i) => t >= (i ? 32.0 : 29.6) && t < 34 && [0, 1, 2].map((k) => <circle key={x + k} cx={x - 12 + k * 12} cy={SUELO - 6} r={3.5} fill={GRAFITO} />))}
      <Flor x={700} tallo={tw(t, [33.9, 36.5], [0, 120], easeOutBack)} abre={0} color="rojo" semilla={10} t={t} />
      <Flor x={980} tallo={tw(t, [34.3, 37], [0, 100], easeOutBack)} abre={0} color="azul" semilla={20} t={t} />
      <Gusanito x={1300} t={t} asoma={t < 39.2 ? tw(t, [35.6, 36.2], [0, 1], easeOutBack) : tw(t, [39.2, 39.8], [1, 0])} mira={-1} />
      {t >= 28.2 && <Taza x={900} y={SUELO} t={t} s={0.9} />}
      {t >= 2.4 && <g opacity={t < 2.8 ? 0.5 : 1}><Palito {...palo} semilla={1} /></g>}
      {t >= 2.8 && <Garabato x={nudoPos[0]} y={nudoPos[1]} r={85} semilla={5} giro={t * 25} quedan={nudo} fantasma={t >= 10.2} />}
      <Polvo x={nudoPos[0]} y={nudoPos[1]} t={t} activo={borrando ? 1 : 0} />
      {/* sopla las migas de goma */}
      {sopla && [0, 1, 2, 3].map((k) => {
        const ph = ((t * 3 + k / 4) % 1);
        const x = 900 + ph * -260, y = 600 - k * 18 + Math.sin(ph * 9 + k) * 10;
        return <g key={k}><Trazo d={`M${x} ${y} q-14 -8 -28 0 t-28 0`} w={3.5} op={0.8} /><circle cx={x - 70} cy={y + 10} r={4} fill="#9A9A9A" /></g>;
      })}
      {t >= 15.0 && <Garabatito x={gx} y={gy} t={t} s={1.6} cara={gCara} salto={gSalto} mira={gMira} />}
      {t >= 4.4 && <Palito {...rayita} rayita semilla={2} enManoI={enManoI} enMano={t >= 38.6 ? <LapizMano rot={-130} /> : undefined} />}
      {(dibujaTaza || conTaza) && <Taza x={915} y={790} t={t} p={tw(t, [25.6, 26.4], [0, 1])} s={1.2} />}
      {riega && <Chorrito de={[rx - 190, 600]} a={[980, SUELO - 10]} t={t} />}
      {t >= 7.2 && t < 8.8 && <Exclama x={rx + 70} y={ry - 430} s={1.3} />}
      {t >= 11.4 && t < 12.2 && <Exclama x={rx + 70} y={ry - 430} s={1.1} />}
      {/* lágrimas: saltan en arco y corren la tinta del suelo */}
      {llora && Array.from({ length: 4 }).map((_, k) => {
        const t0 = 22.3 + k * 1.0;
        const izq = k % 2 === 0;
        return <Lagrima key={k} de={izq ? ojoI : ojoD} a={[izq ? 700 : 980, SUELO]} p={(t - t0) / 0.9} semilla={600 + k} />;
      })}
      {manoP && <Mano punta={manoP} />}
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
  // avión de papel: la mano lo lanza, los lleva hasta la nube y se va
  const avionLlega = tw(t, [59.4, 60.0], [0, 1], easeOut);
  const avionSeVa = tw(t, [64.0, 65.0], [0, 1], easeIn);
  const enAvion = t < 64.0;
  const avion: P2 = [2200 + (900 - 2200) * avionLlega - 1600 * avionSeVa, 690 + bob - 200 * avionSeVa];
  // tobogán final: Rayita dibuja una rampa y bajan por ella hasta salir de la hoja
  const rampa = tw(t, [73.3, 73.9], [0, 1]);
  const baja = tw(t, [74.0, 75.5], [0, 1], easeIn);
  const curva = (u: number): P2 => [(1 - u) * (1 - u) * 1150 + 2 * (1 - u) * u * 1500 + u * u * 2150, (1 - u) * (1 - u) * 640 + 2 * (1 - u) * u * 600 + u * u * 1120];
  const yVuelo = enAvion ? 650 + bob : 620 + bob;
  const ySentado = 665;
  let paloX = 800, paloY = yVuelo + (ySentado - yVuelo) * posa;
  if (t >= 68 && t < 68.6) { paloX = 800 + (1340 - 800) * saltoA; paloY = ySentado - 160 * Math.sin(Math.PI * saltoA) + (560 - ySentado) * saltoA; }
  if (t >= 72.4) { paloX = 1340 + (790 - 1340) * saltoB; paloY = 560 - 180 * Math.sin(Math.PI * saltoB) + (ySentado - 560) * saltoB; }
  if (baja > 0) { const q = curva(baja); paloX = q[0]; paloY = q[1] - 30; }
  const sentadoP = posa > 0.6 && !(t >= 68 && t < 68.6) && !(t >= 72.4 && t < 73.2);
  const dibujando = (t >= 61 && t < 64) || (t >= 65 && t < 68) || (t >= 69 && t < 71);
  const objetivo: P2 = t < 64 ? [nube[0] - 200 + 400 * tw(t, [61, 64], [0, 1]), nube[1] - 60] : t < 68 ? [1340, 300] : [700, 380];

  const rayY = yVuelo - 10 + (ySentado - yVuelo + 10) * posa;
  const rq = baja > 0 ? curva(Math.max(0, baja - 0.12)) : null;
  const rayita: PoseP = {
    x: rq ? rq[0] : 1000, y: rq ? rq[1] - 30 : rayY, s: ESC, sentado: posa > 0.6 || enAvion, cara: "feliz", ojos: ojosDe(t, 21), mira: dibujando ? [objetivo[0] > 1000 ? 0.7 : -0.7, -0.4] : [-0.8, 0],
    brazoI: dibujando && objetivo[0] < 1000 ? [-120 + 10 * Math.sin(t * 9), -10] : [-60, 10],
    brazoD: dibujando && objetivo[0] >= 1000 ? [140 + 10 * Math.sin(t * 9), -10] : [40, 10],
    piernaI: posa < 0.6 && !enAvion ? [-25, 35] : undefined, piernaD: posa < 0.6 && !enAvion ? [20, 25] : undefined,
    rubor: t > 73 ? 0.6 : 0.3, florPelo: 0, torso: baja > 0 ? -25 : 0,
  };
  const palo: PoseP = {
    x: paloX, y: paloY, s: ESC, sentado: sentadoP || enColumpio || enAvion, cara: (t >= 68 && t < 73.2) || baja > 0 ? "grito" : "feliz", ojos: ojosDe(t, 11), torso: baja > 0 ? -25 : 0,
    mira: enColumpio ? [-0.6, -0.2] : [0.8, -0.2], pelos: 1, bufanda: 1,
    brazoI: enColumpio ? [-160, 0] : posa < 0.6 ? [-120, -10] : [-30, 10], brazoD: enColumpio ? [160, 0] : posa < 0.6 ? [80, -10] : [40, 10],
    piernaI: posa < 0.6 && !enAvion ? [-20, 30] : undefined, piernaD: posa < 0.6 && !enAvion ? [15, 25] : undefined,
    rubor: t > 73 ? 0.6 : 0,
  };
  // Garabatito va con ellos a todas partes
  const gq = baja > 0 ? curva(Math.max(0, baja - 0.22)) : null;
  const gPos: P2 = gq ? [gq[0], gq[1] - 10] : enAvion ? [1110, yVuelo + 20] : [1120, ySentado - 10 + (posa < 1 ? (1 - posa) * -40 : 0)];
  const gSalto = !enAvion && !gq && t > 65 && t < 72.4 ? Math.abs(Math.sin(t * Math.PI * 1.6)) * 40 : 0;
  const manoAvion = t < 59.9 ? tw(t, [59.15, 59.5], [0, 1], easeOut) * (1 - tw(t, [59.5, 59.9], [0, 1], easeIn)) : 0;
  const corazon = tw(t, [71, 72.4], [0.5, 1.7], easeOutBack);
  const corazonPos: P2 = [640, 330 + Math.sin(t * 1.8) * 12 - tw(t, [71, 76], [0, 40])];

  return (
    <Hoja dibujo={dibujo} encima={<PasePagina p={tw(t, [75.6, 76.4], [0, 1], easeInOut)} />}>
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
      {avionSeVa < 1 && t >= 59.4 && <Avion x={avion[0]} y={avion[1]} s={1.3} rot={-4 + Math.sin(t * 2) * 3 - 10 * avionSeVa} />}
      {rampa > 0 && <Trazo d={`M1150 640 Q1500 600 2150 1120`} w={6} dash={rampa} />}
      {rampa > 0 && <Trazo d={`M1150 668 Q1500 628 2150 1148`} w={4} dash={rampa} />}
      <Garabatito x={gPos[0]} y={gPos[1]} t={t} s={1.6} cara={gq ? "asombro" : "feliz"} salto={gSalto} mira={-0.6} />
      {!enColumpio && <Palito {...palo} semilla={1} />}
      <Palito {...rayita} rayita semilla={2} enManoI={dibujando && objetivo[0] < 1000 ? <LapizMano rot={-110} /> : undefined} enMano={dibujando && objetivo[0] >= 1000 ? <LapizMano rot={-200} /> : undefined} />
      {manoAvion > 0 && <Mano punta={[1700 + 300 * (1 - manoAvion), 420 + 200 * (1 - manoAvion)]} lapiz={false} />}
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
const Jardin: React.FC<{ t: number; jardin: number; baila?: number; salta?: number; arcoiris?: number; margen?: number }> = ({ t, jardin, baila = 0, salta = 0, arcoiris = 0, margen = 0 }) => (
  <g>
    <Papeleria />
    <DibujitosMargen t={t} vida={1} salta={margen} />
    <Arcoiris cx={960} cy={640} r={620} p={arcoiris} />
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
  const pareja = t >= 97.4 && t < 99.3;
  const pintaArco = t >= 94.4 && t < 97.4;
  const arco = tw(t, [94.4, 97.4], [0, 1]);
  // la mano del dibujante les dibuja un corazón gigante alrededor
  const corazonP = tw(t, [113.0, 116.4], [0, 1], easeInOut);
  const manoCorazon = t >= 112.6 && t < 117.2;
  const abrazo = tw(t, [117.2, 118.2], [0, 1], easeInOut);
  // Garabatito: ayuda a borrar saltando sobre el garabato, juega entre las flores y termina sobre el corazón
  const clavesG: [number, number][] = [[76.4, 1210], [82.2, 1210], [82.6, 1150], [86.0, 1150], [86.4, 1210], [110.4, 1210], [111.4, 1420], [112.4, 1300], [117.6, 1300], [118.4, 965]];
  const gx = ruta(t, clavesG);
  const sobreCorazon = t >= 118.4;
  const gy = sobreCorazon ? 470 : SUELO;
  const gSalto = t >= 82.6 && t < 86 ? Math.abs(Math.sin((t - 82.6) * Math.PI * 1.8)) * 300
    : sobreCorazon ? Math.abs(Math.sin(t * Math.PI * 1.33)) * 30 : t > 117.6 && t < 118.4 ? Math.sin(((t - 117.6) / 0.8) * Math.PI) * 330 : -saltitos(t, clavesG, 30, 3);
  const manoPunta: P2 = t < 113.0 ? [1900 - 700 * tw(t, [112.6, 113.0], [0, 1], easeOut), 700] : t < 116.4 ? puntoCorazon(corazonP, 965, 560, 20) : [1300 + 900 * tw(t, [116.4, 117.2], [0, 1], easeIn), 460 + 700 * tw(t, [116.4, 117.2], [0, 1], easeIn)];
  const plano = cortesH(t, [
    [76.4, { zoom: 1 }], [82.4, { zoom: 1.5, foco: [1060, 540] }], [86.0, { zoom: 1 }],
    [88.8, { zoom: 1.8, foco: [1090, 440] }], [92.2, { zoom: 1 }], [94.4, { zoom: 0.92 }], [97.4, { zoom: 1 }],
    [113.0, { zoom: 0.95 }], [117.2, { zoom: 1.3, foco: [965, 600] }],
  ]);
  const extraZoom = t >= 121.6 ? tw(tr, [121.6, 124.4], [1, 1.06]) : 1;

  const palo: PoseP = {
    x: px, y: (t < 77.2 ? yCae : SUELO) + rie + saltitos(t, clavesP, 18), s: ESC, sy: squash, sx: 2 - squash, bufanda: 1, pelos: 1, ojos: ojosDe(t, 11),
    cara: t >= 80 && t < 82.2 ? "asombro" : borra ? "neutro" : "feliz", rubor: pareja ? 0.6 : 0.3,
    mira: t < 80 ? [0.4, -0.2] : borra || dibujaFlor ? [0.6, -0.8] : manos && t >= 118.2 ? [0, 0.1] : [0.8, 0],
    brazoD: borra ? [154 + 12 * Math.sin(t * 18), 0] : dibujaFlor ? [150 + 6 * Math.sin(t * 10), -5] : pintaArco ? [140 + 30 * Math.sin(t * 2), -10] : manos ? [80 + 20 * abrazo, -10 - 40 * abrazo] : siembra ? [20, -10] : [25, -10],
    brazoI: t < 77.2 ? [-150, 0] : [-25, 15],
    torso: siembra ? -40 : 8 * abrazo, cabeza: siembra ? -15 : pareja || abrazo > 0 ? 12 : 0,
  };
  const rayita: PoseP = {
    x: 1080, y: (t < 77.2 ? yCae + 20 : SUELO) + rie, s: ESC, sy: squash, sx: 2 - squash, ojos: ojosDe(t, 21),
    cara: t >= 78.6 && t < 86 ? "triste" : "feliz", rubor: pareja ? 1 : dibujaFlor ? 0.5 : 0.2,
    mira: t >= 78.6 && t < 82.2 ? [0, -0.8] : manos && t >= 118.2 ? [0, 0.1] : [-0.8, 0],
    cabeza: t >= 78.6 && t < 86 ? 12 : pareja ? -12 : 0,
    brazoI: manos ? [-75 - 20 * abrazo, 5 + 40 * abrazo] : t < 77.2 ? [-150, 0] : [-25, 15], brazoD: t < 77.2 ? [150, 0] : [25, -10],
    torso: siembra ? 40 : -8 * abrazo, florPelo: tw(t, [89.2, 92.2], [0, 1], easeOutBack),
  };
  const hueco = (t >= 79.4 && t < 82.4) || borra;

  return (
    <Hoja dibujo={dibujo} {...(() => { const c = camaraH(plano); return { ...c, zoom: c.zoom * extraZoom, centro: c.centro ?? [960, 600] as P2 }; })()}>
      <Jardin t={t} jardin={jardin} arcoiris={arco} />
      {corazonP > 0 && <path d={pathCorazon(965, 560, 20)} fill={corazonP >= 1 ? "url(#lapiz-rosa)" : "none"} fillOpacity={0.5} stroke={GRAFITO} strokeWidth={6}
        pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - corazonP} />}
      <Gusanito x={1450} t={t} asoma={tw(t, [103.5, 104.1], [0, 1], easeOutBack)} mira={t >= 105.9 && t < 108 ? 0 : -1} />
      {/* semillas */}
      {siembra && [600, 720, 1200, 1320, 1500].map((x, i) => t > 99.8 + i * 0.6 && <circle key={x} cx={x} cy={SUELO - 6} r={4} fill={GRAFITO} />)}
      <Palito {...palo} semilla={1} enMano={borra ? <Goma rot={150} /> : dibujaFlor || pintaArco ? <LapizMano rot={-200} /> : hueco ? <Goma rot={160} s={0.9} /> : undefined} />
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
      <Garabatito x={gx} y={gy} t={t} s={1.6} salto={gSalto} cara={t >= 105.9 && t < 107 ? "asombro" : "feliz"} mira={-0.5} />
      <FloresJardin t={t} jardin={jardin} />
      {manoCorazon && <Mano punta={manoPunta} />}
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
    // modo flipbook: en cada tiempo se pasa la página y cada hoja tiene una pose distinta
    const POSES: Partial<PoseP>[] = [
      { brazoI: [-150, 0], brazoD: [150, 0], piernaI: [-30, 0], piernaD: [30, 0], y: SUELO - 40 },
      { brazoI: [-60, 30], brazoD: [160, -10], piernaI: [-10, 0], piernaD: [70, -60], torso: -12 },
      { brazoI: [-170, 0], brazoD: [60, -30], piernaI: [-70, 60], piernaD: [10, 0], torso: 12 },
      { brazoI: [-120, -60], brazoD: [120, 60], piernaI: [-25, 40], piernaD: [25, -40], y: SUELO - 70 },
    ];
    p = POSES[b.n % 4];
    r = POSES[(b.n + 2) % 4];
  } else {
    const arriba = b.n % 2 === 0;
    p = { x: 830 + 50 * vaiven, y: SUELO - 12 * salto, torso: 8 * vaiven, brazoI: arriba ? [-160, 0] : [-40, 20], brazoD: arriba ? [40, -20] : [160, 0] };
    r = { x: 1090 + 50 * vaiven, y: SUELO - 12 * salto, torso: 8 * vaiven, brazoI: arriba ? [-40, 20] : [-160, 0], brazoD: arriba ? [160, 0] : [40, -20] };
  }
  const pl = t - T.la2;
  const bailaFlor = 0.6 * vaiven;
  const voces = [130.0, 131.0, 136.0, 142.0];
  return (
    <Hoja dibujo={dibujo} zoom={1 + 0.06 * Math.exp(-pl * 2.5) + 0.012 * golpe} centro={[960, 600]} sacudir={pl < 0.2 ? 14 : 0}
      encima={seccion === 2 ? <PasePagina p={fase / 0.22} /> : undefined}>
      <Jardin t={t} jardin={1} baila={bailaFlor} salta={golpe} arcoiris={1} margen={golpe} />
      <Gusanito x={1450} t={t} asoma={1} baila={vaiven} mira={vaiven} />
      <Garabatito x={960} y={SUELO} t={t} s={1.6} salto={60 * salto} cara={b.n % 2 ? "feliz" : "asombro"} rot={10 * vaiven} />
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
      {/* la mano del dibujante marca el compás con el lápiz */}
      <Mano punta={[1760, 790 - 90 * Math.sin(Math.PI * fase)]} />
      {fase < 0.12 && <Trazo d="M1720 800 l-20 -10 M1800 800 l20 -10 M1760 815 l0 14" w={4} />}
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
  // la mano firma la hoja, deja el lápiz y se va
  const firma = tw(t, [147.4, 148.7], [0, 1]);
  const zf = zoom * 1.02;
  const aPant = (q: P2): P2 => [960 + (q[0] - 960) * zf, 540 + (q[1] - 540) * zf];
  const puntaFirma = aPant([1180 + 430 * firma, 1000 + Math.sin(firma * 40) * 14]);
  const lapizSuelto = t >= 149.3;
  const puntaMano: P2 = t < 148.7 ? puntaFirma : t < 149.3 ? [puntaFirma[0] + (1290 - puntaFirma[0]) * tw(t, [148.7, 149.3], [0, 1], easeInOut), puntaFirma[1] + (760 - puntaFirma[1]) * tw(t, [148.7, 149.3], [0, 1], easeInOut)]
    : [1290 + 1000 * tw(t, [149.3, 150.1], [0, 1], easeIn), 760 + 600 * tw(t, [149.3, 150.1], [0, 1], easeIn)];
  const manoVisible = t >= 147.2 && t < 150.1;
  const tapa = tw(t, [150.4, 151.4], [0, 1], easeInOut);
  const blanco = tw(t, [151.5, 151.9], [0, 1]);
  const titulo = tw(t, [151.9, 152.5], [0, 1], easeOut);
  const encima = (
    <g>
      {lapizSuelto && <g transform="translate(1290 760) rotate(-70) scale(1.3)"><LapizMano rot={0} /></g>}
      {manoVisible && <g filter="url(#hervir3)"><Mano punta={puntaMano} lapiz={!lapizSuelto} /></g>}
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
      <Jardin t={t} jardin={1} arcoiris={1} />
      <Gusanito x={1450} t={t} asoma={1} mira={0} baila={Math.sin(t * 6) * 0.5} />
      <Garabatito x={960} y={SUELO} t={t} s={1.6} salto={t > 147.8 ? Math.abs(Math.sin(t * Math.PI * 2)) * 60 : 0} cara="feliz" rot={Math.sin(t * 9) * 12} />
      <clipPath id="firmaClip"><rect x={1170} y={920} width={460 * firma} height={140} /></clipPath>
      {firma > 0 && <text x={1180} y={1030} fontFamily={letraTitulo} fontSize={78} fill={GRAFITO} clipPath="url(#firmaClip)">Borra de mí</text>}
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
