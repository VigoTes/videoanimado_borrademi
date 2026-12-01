import { Easing, interpolate } from "remotion";

export const easeInOut = Easing.inOut(Easing.cubic);
export const easeOut = Easing.out(Easing.cubic);
export const easeIn = Easing.in(Easing.cubic);
export const easeOutBack = Easing.out(Easing.back(1.7));

export type P2 = [number, number];

/** Interpola con clamp y easing (easeInOutCubic por defecto). */
export const tw = (f: number, rango: P2, valores: P2, easing = easeInOut) =>
  interpolate(f, rango, valores, { easing, extrapolateLeft: "clamp", extrapolateRight: "clamp" });

/** Pseudoaleatorio determinista en [0,1). */
export const azar = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/** Respiración: escala vertical 1.00–1.03, ciclo ~2 s a 30 fps. */
export const respirar = (f: number, fase = 0) => 1 + 0.015 * (1 - Math.cos(((f + fase) / 60) * 2 * Math.PI));

/** Parpadeo aleatorio cada 2.5–4 s, ojos cerrados 4 frames. Devuelve apertura 0.1..1 */
export const parpadeo = (f: number, semilla = 0) => {
  let t = 30 + Math.floor(azar(semilla) * 40);
  let i = 0;
  while (t <= f) {
    if (f < t + 4) return 0.1;
    t += 75 + Math.floor(azar(semilla + ++i) * 45);
  }
  return 1;
};

const hex = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
export const mezclar = (a: string, b: string, t: number) => {
  const A = hex(a), B = hex(b);
  return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join("");
};
