import { Audio, staticFile, useCurrentFrame } from "remotion";
import { azar, easeIn, easeOut, easeOutBack, tw, type P2 } from "../comun/anim";
import { abierta } from "../comun/rudo";
import { fr, T } from "../comun/tiempos";
import { circuloMano, Garabato, GRAFITO, Hoja, LAPICES, Trazo } from "./hoja";
import { Arbolito, COLORES, ESC, Escalera, Flor, Pajaro, Sol, Suelo, SUELO, tiempoDibujo } from "./piezas";
import { LapizMano, ojoDe, Palito, type PoseP } from "./palitos";
import { DibujitosMargen, Garabatito, Gusanito, Papeleria, Taza } from "./extras";

/** Prueba de la escena 5: de "para por fin" (0:44) a 1:00, con la canción. */
export const DESDE = 44;
export const DURACION_PRUEBA = 16;

/** Prueba suelta de la escena 5, con la canción. */
export const Guion3Lagrimas: React.FC = () => {
  const frame = useCurrentFrame();
  const { t, dibujo } = tiempoDibujo(frame + fr(DESDE));
  return (
    <>
      <Audio src={staticFile("audio/borrademi.mp3")} trimBefore={fr(DESDE)} />
      <E5 t={t} dibujo={dibujo} />
    </>
  );
};

/** Escenas 4 y 5: crescendo (40.4) → "¡LÁGRIMAS!" → hasta el interludio (59.15). */
export const E5: React.FC<{ t: number; dibujo: number }> = ({ t, dibujo }) => {
  const p = t - T.la1; // < 0 antes del "LÁ"
  const despues = p >= 0;

  // ── antes del LÁ ──
  const escalera = tw(t, [40.6, 50.5], [0, 1], easeOut);
  const parado = tw(t, [T.mas1, T.mas1 + 0.6], [0, 1], easeOutBack);
  const rayX = 1150 + (1050 - 1150) * tw(t, [T.mas1, T.mas1 + 0.8], [0, 1]);
  const agacha = tw(t, [51.5, 52.1], [0, 1], easeIn);
  const nudo = tw(t, [40.4, 51.5], [0.45, 0.05]);

  // ── después: vuelo ──
  const vuelo = despues ? tw(p, [0.03, 3], [0, -470], easeOut) + Math.sin(p * 2.2) * 14 * tw(p, [3, 4], [0, 1]) : 0;
  const estira = despues ? 1 + 0.25 * Math.exp(-p * 3) : 1 - 0.15 * agacha;
  const flores = despues ? tw(p, [0, 0.5], [0, 1], easeOutBack) : 0;
  const zoom = despues ? 1 + 0.15 * Math.exp(-p * 2.2) : 1 + 0.05 * agacha;
  const sacudir = despues && p < 0.2 ? 22 : 0;
  const luz = !despues && t >= T.la1 - 0.2 ? 0.86 : 1;
  const camY = despues ? vuelo * 0.55 : 0; // la cámara los sigue hacia arriba

  const palo: PoseP = despues
    ? { x: 870, s: ESC, y: SUELO + vuelo, torso: -4, cabeza: -10, brazoI: [-160, -10], brazoD: [130, 20], piernaI: [-20, 30], piernaD: [15, 25], pelos: 1, cara: "grito", bufanda: 1, mira: [0.3, -0.8], sy: estira, sx: 2 - estira, rubor: 0.6 }
    : {
      x: 830, s: ESC, y: SUELO, sentado: parado < 0.5, torso: 6 - 6 * parado, cabeza: t < 46 ? 18 : -8,
      brazoI: [-15, 10], brazoD: parado > 0.5 ? [70 + 10 * tw(t, [50, 50.6], [0, 1]), -10] : [20, 10],
      pelos: tw(t, [40.4, 50], [0.3, 0.8]), bufanda: 1, cara: t < 46.5 ? "triste" : t < T.mas1 ? "asombro" : "neutro",
      mira: t < 46.5 ? [0, 0.7] : t < T.mas1 ? [0.8, -0.6] : [0.9, 0], sy: estira, sx: 2 - estira,
      piernaI: [-12 + 20 * agacha, -30 * agacha], piernaD: [12 - 20 * agacha, 30 * agacha], rubor: t > 50 ? 0.4 : 0,
    };
  const rayita: PoseP = despues
    ? { x: 1040, s: ESC, y: SUELO + vuelo * 1.05 - 30, torso: 6, cabeza: 8, brazoI: [-110, -20], brazoD: [160, 10], piernaI: [-25, 30], piernaD: [20, 20], cara: "grito", mira: [-0.3, -0.8], sy: estira, sx: 2 - estira, rubor: 0.6 }
    : t < T.mas1
      ? { x: rayX, s: ESC, y: SUELO, torso: 4, cabeza: -12, brazoI: [-30, 20], brazoD: [118, -8], cara: "feliz", mira: [0.6, -0.8] }
      : { x: rayX, s: ESC, y: SUELO, torso: -2, cabeza: -6, brazoI: [-75, 5], brazoD: [30, 10], cara: "feliz", mira: [-0.9, 0], rubor: 0.5, sy: estira, sx: 2 - estira,
        piernaI: [-12 + 20 * agacha, -30 * agacha], piernaD: [12 - 20 * agacha, 30 * agacha] };

  const centro: P2 = [950, 560 + camY];
  // crescendo: cortes cada vez más rápidos (escalera, caras, Garabatito)
  const topeEscalera = SUELO - 560 * escalera;
  const cortes: [number, P2 | null, number][] = [
    [40.4, null, 1], [44.0, [1365, topeEscalera + 60], 1.7], [45.5, [845, 600], 2.0], [46.75, null, 1], [47.5, [1365, topeEscalera + 40], 1.9],
    [48.1, [1150, 450], 2.0], [48.5, [760, SUELO - 40], 2.3], [48.8, null, 1],
  ];
  let corte: [number, P2 | null, number] = cortes[0];
  for (const c of cortes) if (t >= c[0]) corte = c;
  const primerPlano = !despues && t < T.mas1 && corte[1] !== null;
  // Garabatito: salta emocionado, y en el LÁ se agarra del pie de Palo
  const gSalto = !despues && t > 46 ? Math.abs(Math.sin(t * Math.PI * 2.6)) * 34 : 0;
  const ojo = ojoDe(palo, 1);

  return (
    <>
      <Hoja dibujo={dibujo} luz={luz} zoom={primerPlano ? corte[2] : zoom} centro={primerPlano ? corte[1]! : centro} aPantalla={primerPlano ? [960, 540] : undefined} sacudir={sacudir}>
        <g transform={`translate(0 ${-camY})`}>
          {/* suelo */}
          <Papeleria />
          <DibujitosMargen t={t} vida={tw(t, [44, 46], [0, 1])} salta={despues ? 1 : tw(t, [47, 49], [0, 1])} />
          <Suelo />
          {!despues && <Taza x={900} y={SUELO} t={t} s={0.9} />}
          <Gusanito x={1520} t={t} asoma={despues ? tw(p, [0.1, 0.6], [0, 1], easeOutBack) : 0} baila={despues ? Math.sin(t * 8) : 0} />
          <Arbolito />
          <Sol color={despues ? 1 : 0} t={t} />
          {/* manchas de lágrimas (tinta corrida) */}
          {[700, 980].map((x, i) => (
            <path key={x} d={circuloMano(x, SUELO + 6, 26 + 30 * flores, 300 + i, 0.05)} fill={LAPICES.azul} fillOpacity={0.22} stroke={LAPICES.azul} strokeOpacity={0.5} strokeWidth={3} />
          ))}
          {/* la escalera que dibuja Rayita (se borra en el LÁ) */}
          <g opacity={despues ? 0.08 : 1}><Escalera x={1330} p={escalera} /></g>
          {/* flores */}
          <Flor x={700} tallo={120 + 160 * flores} abre={flores} color="rojo" semilla={10} t={t} />
          <Flor x={980} tallo={100 + 220 * flores} abre={flores} color="azul" semilla={20} t={t} />
          {despues && [120, 470, 560, 1180, 1420, 1600, 1800].map((x, i) => {
            const a = tw(p, [0.1 + i * 0.07, 0.6 + i * 0.07], [0, 1], easeOutBack);
            return <Flor key={x} x={x} tallo={60 + 140 * a + azar(i) * 60} abre={a} color={COLORES[i % 6]} semilla={40 + i * 10} t={t} />;
          })}
          {/* lo que queda del nudo sobre Palo */}
          {!despues && <Garabato x={palo.x + 10} y={palo.y - (parado > 0.5 ? 480 : 330)} r={85} semilla={5} giro={t * 25} quedan={nudo} />}
          {!despues && t < 47 && [0, 1].map((k) => {
            const ph = ((t - 40 + k * 1.2) % 2.4) / 2.4;
            const o = ojoDe(palo, k ? 1 : -1);
            return <path key={k} d={circuloMano(o[0], o[1] + 10 + ph * 200, 6, 600 + k, 0.1)} fill={LAPICES.azul} fillOpacity={0.5} stroke={LAPICES.azul} strokeWidth={3} opacity={1 - ph} />;
          })}
        </g>

        {/* estallido de rayas de colores desde las manos */}
        {despues && Array.from({ length: 44 }).map((_, i) => {
          const a = (i / 44) * Math.PI * 2 + azar(i) * 0.1;
          const ini = 60 + tw(p, [0.15, 1.8], [0, 1400], easeIn) * (0.6 + azar(i + 3) * 0.6);
          const fin = ini + tw(p, [0, 0.2], [0, 1], easeOut) * (300 + azar(i + 7) * 700);
          const c: P2 = [950, 560 + camY * 0.4];
          return (
            <Trazo key={i} d={`M${c[0] + Math.cos(a) * ini} ${c[1] + Math.sin(a) * ini} L${c[0] + Math.cos(a) * fin} ${c[1] + Math.sin(a) * fin}`}
              c={LAPICES[COLORES[i % 6]]} w={10 + (i % 3) * 4} op={0.85} />
          );
        })}

        {/* lágrimas que salpican hacia arriba en el LÁ */}
        {despues && p < 1.2 && Array.from({ length: 10 }).map((_, i) => {
          const a = -Math.PI / 2 + (azar(i + 70) - 0.5) * 1.8;
          const d = tw(p, [0, 1.2], [0, 1], easeOut) * (250 + azar(i) * 350);
          return <path key={i} d={circuloMano(ojo[0] + Math.cos(a) * d, ojo[1] - camY + Math.sin(a) * d, 8 + (i % 3) * 3, 700 + i, 0.1)} fill={LAPICES.azul} fillOpacity={0.6} stroke={LAPICES.azul} strokeWidth={3} />;
        })}

        {/* pájaros */}
        {despues && Array.from({ length: 7 }).map((_, i) => {
          const q = tw(p, [0.2 + i * 0.12, 4 + i * 0.3], [0, 1]);
          return q > 0 && <Pajaro key={i} x={500 + i * 160 + q * 700} y={760 - q * 700 - azar(i) * 120} t={t + i} s={0.8 + azar(i + 1) * 0.6} />;
        })}

        <g transform={`translate(0 ${-camY})`}>
          {/* trazos de velocidad bajo ellos */}
          {despues && p < 2 && [850, 890, 1010, 1050].map((x, i) => (
            <Trazo key={x} d={`M${x} ${SUELO + vuelo + 30 + i * 8} L${x} ${SUELO + vuelo + 120 + 140 * Math.exp(-p * 2)}`} w={4} op={1 - p / 2} />
          ))}
          {/* espirales de colores que los acompañan */}
          {despues && [0, 1, 2, 3].map((k) => {
            const pts: P2[] = Array.from({ length: 14 }).map((_, j) => {
              const a = j * 0.7 + t * 3 + k * 1.6;
              const r = 40 + j * 13;
              return [955 + Math.cos(a) * r * 1.5, SUELO + vuelo - 230 + Math.sin(a) * r * 1.1];
            });
            return <Trazo key={k} d={abierta(pts)} c={LAPICES[COLORES[k + 1]]} w={6} op={tw(p, [0.3, 0.8], [0, 0.8])} />;
          })}
          <Garabatito x={despues ? palo.x - 40 : 760} y={despues ? SUELO + vuelo + 70 : SUELO} t={t} s={1.6} cara={despues ? (p < 1 ? "asombro" : "feliz") : "feliz"}
            salto={gSalto} mira={despues ? 0.3 : 0.6} rot={despues ? Math.sin(t * 5) * 15 : 0} />
          {despues && <Trazo d={`M${palo.x - 40} ${SUELO + vuelo + 40} L${palo.x - 20} ${SUELO + vuelo - 5}`} w={4} />}
          <Palito {...palo} semilla={1} />
          <Palito {...rayita} rayita semilla={2} enMano={!despues && t < T.mas1 ? <LapizMano rot={-130} /> : undefined} />
          {/* las manos tomadas */}
          {(despues || t > 50.2) && <path d={circuloMano(950, (despues ? SUELO + vuelo : SUELO) - 175, 12, 900, 0.1)} fill="none" stroke={GRAFITO} strokeWidth={4} />}
        </g>
      </Hoja>
    </>
  );
};
