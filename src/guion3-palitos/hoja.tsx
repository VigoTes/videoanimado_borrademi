/**
 * Guion 3: todo es un dibujo en papel blanco, y cada dibujo está "fotografiado" por separado.
 * <Hoja> pone el papel, la luz de lámpara, el temblor de registro de cada foto y los filtros de lápiz.
 */
import { AbsoluteFill } from "remotion";
import { azar, type P2 } from "../comun/anim";
import { abierta } from "../comun/rudo";

export const GRAFITO = "#2B2B2B";
export const PAPEL = "#F7F5EF";
export const LAPICES = {
  azul: "#3B6FD8", amarillo: "#F2C230", rojo: "#E2483D", verde: "#4BA35A", rosa: "#EE7FB0", naranja: "#F08A2E",
} as const;
export type Lapiz = keyof typeof LAPICES;

/** Filtros: trazo que hierve (cambia con cada dibujo), grano de grafito y fibras del papel. */
const Defs: React.FC<{ dibujo: number }> = ({ dibujo }) => {
  const s = (dibujo % 6) + 1;
  return (
    <defs>
      <filter id="hervir3" x={-200} y={-200} width={2320} height={1480} filterUnits="userSpaceOnUse">
        <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves={2} seed={s} result="r" />
        <feDisplacementMap in="SourceGraphic" in2="r" scale={6} xChannelSelector="R" yChannelSelector="G" result="d" />
        {/* grano del grafito: el trazo no es sólido, el papel se asoma */}
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={1} seed={s + 20} result="g" />
        <feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.6 1.75" result="ga" />
        <feComposite in="d" in2="ga" operator="in" />
      </filter>
      <filter id="fibras3" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.003 0.012" numOctaves={4} seed={3} />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <filter id="grano3" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves={2} seed={(dibujo % 5) + 40} stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <radialGradient id="vineta3" cx="0.42" cy="0.38" r="0.85">
        <stop offset="0.55" stopColor="#000" stopOpacity={0} />
        <stop offset="1" stopColor="#3A2A10" stopOpacity={0.38} />
      </radialGradient>
      <radialGradient id="lampara3" cx="0.25" cy="0.1" r="0.9">
        <stop offset="0" stopColor="#FFE9B8" stopOpacity={0.35} />
        <stop offset="1" stopColor="#FFE9B8" stopOpacity={0} />
      </radialGradient>
      {/* lápices de colores: rayado diagonal */}
      {(Object.keys(LAPICES) as Lapiz[]).map((k, i) => (
        <pattern key={k} id={`lapiz-${k}`} width={9} height={9} patternUnits="userSpaceOnUse" patternTransform={`rotate(${35 + i * 7})`}>
          <rect width={9} height={9} fill={LAPICES[k]} opacity={0.18} />
          <line x1={0} y1={2} x2={9} y2={2} stroke={LAPICES[k]} strokeWidth={4} opacity={0.85} />
          <line x1={0} y1={6.5} x2={9} y2={6.5} stroke={LAPICES[k]} strokeWidth={2} opacity={0.5} />
        </pattern>
      ))}
    </defs>
  );
};

/**
 * `dibujo`: número de dibujo (cambia cada 2 o 3 frames). Cada uno es una foto distinta:
 * la hoja se corre ±3 px, gira ±0.3° y la exposición varía ±2 %.
 * `luz`: 1 normal, menos de 1 más oscuro. `zoom` y `sacudir` son de la cámara (la foto).
 */
export const Hoja: React.FC<{
  dibujo: number; luz?: number; zoom?: number; centro?: P2; sacudir?: number; children: React.ReactNode;
  /** color de la mesa (se ve al alejar la cámara) y capa encima de la hoja, en coordenadas de pantalla */
  mesa?: string; encima?: React.ReactNode;
  /** dónde queda `centro` en la pantalla (por defecto, en el mismo lugar). Para centrar un primer plano: [960, 540] */
  aPantalla?: P2;
}> = ({ dibujo, luz = 1, zoom = 1, centro = [960, 540], sacudir = 0, children, mesa = "#6E5A44", encima, aPantalla }) => {
  const dx = (azar(dibujo * 3.1) - 0.5) * 6 + (azar(dibujo * 7.7) - 0.5) * sacudir;
  const dy = (azar(dibujo * 5.3) - 0.5) * 6 + (azar(dibujo * 9.1) - 0.5) * sacudir;
  const rot = (azar(dibujo * 2.3) - 0.5) * 0.6;
  const expo = luz * (1 + (azar(dibujo * 4.7) - 0.5) * 0.04);
  return (
    <AbsoluteFill style={{ background: mesa, filter: `brightness(${expo})` }}>
      <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
        <Defs dibujo={dibujo} />
        <g transform={`translate(${(aPantalla ?? centro)[0] + dx} ${(aPantalla ?? centro)[1] + dy}) rotate(${rot}) scale(${zoom * 1.02}) translate(${-centro[0]} ${-centro[1]})`}>
          <rect x={-60} y={-60} width={2040} height={1200} fill={PAPEL} />
          <rect x={-60} y={-60} width={2040} height={1200} filter="url(#fibras3)" opacity={0.18} style={{ mixBlendMode: "multiply" }} />
          <g filter="url(#hervir3)">{children}</g>
        </g>
        {encima}
        <rect width={1920} height={1080} filter="url(#grano3)" opacity={0.1} style={{ mixBlendMode: "multiply" }} />
        <rect width={1920} height={1080} fill="url(#lampara3)" />
        <rect width={1920} height={1080} fill="url(#vineta3)" />
      </svg>
    </AbsoluteFill>
  );
};

/** Trazo de lápiz. */
export const Trazo: React.FC<{ d: string; c?: string; w?: number; op?: number; dash?: number }> = ({ d, c = GRAFITO, w = 5, op = 1, dash }) => (
  <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={op}
    pathLength={dash !== undefined ? 1 : undefined} strokeDasharray={dash !== undefined ? "1 1" : undefined} strokeDashoffset={dash !== undefined ? 1 - dash : undefined} />
);

/** Círculo a mano: no cierra del todo, se solapa un poco. */
export const circuloMano = (cx: number, cy: number, r: number, semilla: number, solape = 0.35) => {
  const a0 = azar(semilla) * Math.PI * 2;
  const n = 10;
  const pts: P2[] = [];
  for (let i = 0; i <= n; i++) {
    const a = a0 + (i / n) * (Math.PI * 2 + solape);
    const rr = r * (1 + (azar(semilla + i * 1.7) - 0.5) * 0.08) * (i === n ? 0.94 : 1);
    pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
  }
  return abierta(pts);
};

/** Garabato enredado (la tristeza). `borrado` 0..1 quita trazos; `giro` en grados. */
export const Garabato: React.FC<{ x: number; y: number; r: number; semilla: number; giro?: number; quedan?: number; c?: string; fantasma?: boolean }> = ({
  x, y, r, semilla, giro = 0, quedan = 1, c = GRAFITO, fantasma = true,
}) => {
  const pts: P2[] = [];
  const n = 26;
  for (let i = 0; i < n; i++) {
    const a = i * 2.3 + azar(semilla + i) * 1.2;
    const rr = r * (0.35 + azar(semilla + i * 3.3) * 0.65);
    pts.push([Math.cos(a) * rr * 1.3, Math.sin(a) * rr * 0.75]);
  }
  const visibles = Math.max(2, Math.round(n * quedan));
  return (
    <g transform={`translate(${x} ${y}) rotate(${giro})`}>
      {fantasma && quedan < 1 && <Trazo d={abierta(pts)} w={4} op={0.08} />}
      <Trazo d={abierta(pts.slice(0, visibles))} c={c} w={4} />
    </g>
  );
};
