/** Marcas de tiempo de "Borra de mí" (segundos), confirmadas con el usuario. */
export const FPS = 30;
export const DURACION = 152.86;

export const T = {
  intro: 0,
  borra1: 4.4, malo1: 10.0, cuida1: 16.4, despacio1: 21.9, siembra1: 28.0, llanto1: 33.7,
  para1: 40.4, ser1: 46.0, mas1: 49.1,
  la1: 52.35, // ⭐ subidón: golpe de la banda en la "Á"
  interludio: 59.15,
  borra2: 76.4, malo2: 82.1, cuida2: 88.4, despacio2: 94.2, siembra2: 99.3, llanto2: 105.9,
  para2: 112.4, ser2: 118.2, mas2: 121.4, // 121.6–124.4 la banda se corta
  la2: 124.4, // 💃 baile
  final: 146.0,
  fin: DURACION,
};

/** Tempo: 160 BPM (negra = 0.375 s); el baile marca medio tiempo (0.75 s). */
export const NEGRA = 60 / 160;
export const COMPAS = NEGRA * 8; // compás de 4 tiempos a medio tiempo = 3 s

export const fr = (s: number) => Math.round(s * FPS);

/** Fase del pulso (0..1) y número de tiempo desde `ancla`, con periodo `p`. */
export const pulso = (t: number, ancla = T.la2, p = NEGRA * 2) => {
  const x = (t - ancla) / p;
  return { n: Math.floor(x), fase: x - Math.floor(x) };
};
