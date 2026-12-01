import { azar, type P2 } from "../comun/anim";
import { abierta } from "../comun/rudo";
import { fr, T } from "../comun/tiempos";
import { circuloMano, GRAFITO, LAPICES, type Lapiz, Trazo } from "./hoja";

export const SUELO = 860;
export const ESC = 1.5; // escala de los palitos
export const COLORES: Lapiz[] = ["amarillo", "rojo", "verde", "azul", "rosa", "naranja"];

/**
 * Tiempo "dibujado" para un frame absoluto de la canción:
 * en 3s hasta "ser algo" (parte triste) y en 2s después, anclado a cada "LÁ" para que el
 * estallido caiga en su frame exacto. Antes del 1.er LÁ se congela 6 frames; antes del 2.º,
 * mientras la banda se corta (121.6 → 124.4). `dibujo` identifica la foto (cambia con cada dibujo).
 */
export const tiempoDibujo = (F: number) => {
  const la1 = fr(T.la1), la2 = fr(T.la2), corte = fr(121.6);
  if (F >= la1 - 6 && F < la1) return { t: (la1 - 6) / 30, dibujo: la1 - 6 };
  if (F >= corte && F < la2) return { t: corte / 30, dibujo: corte };
  const ancla = F >= la2 ? la2 : la1;
  const paso = F < fr(T.ser1) ? 3 : 2;
  const f = ancla + Math.floor((F - ancla) / paso) * paso;
  return { t: f / 30, dibujo: f };
};

export const Suelo: React.FC<{ p?: number }> = ({ p = 1 }) => (
  <Trazo d={abierta([[-40, SUELO + 4], [500, SUELO - 3], [1000, SUELO + 3], [1500, SUELO - 2], [1980, SUELO + 2]])} w={5.5} dash={p < 1 ? p : undefined} />
);

export const Flor: React.FC<{ x: number; tallo: number; abre: number; color: Lapiz; semilla: number; t: number; y?: number; baila?: number }> = ({
  x, tallo, abre, color, semilla, t, y = SUELO, baila = 0,
}) => {
  if (tallo <= 1) return null;
  const top: P2 = [x + Math.sin(t * 2 + semilla) * 6 * abre + baila * 30, y - tallo * (1 - Math.abs(baila) * 0.08)];
  const r = 18 + 42 * abre;
  return (
    <g>
      <Trazo d={abierta([[x, y], [x + 6 + baila * 8, y - tallo * 0.5], top])} c={LAPICES.verde} w={6} />
      {tallo > 50 && <path d={abierta([[x + 3, y - tallo * 0.4], [x + 34, y - tallo * 0.5 - 10], [x + 8, y - tallo * 0.45]])} fill="url(#lapiz-verde)" stroke={LAPICES.verde} strokeWidth={4} />}
      {abre < 0.05 ? (
        tallo > 40 && <path d={abierta([[top[0] - 14, top[1]], [top[0], top[1] - 30], [top[0] + 14, top[1]], [top[0] - 14, top[1]]])} fill="url(#lapiz-verde)" stroke={GRAFITO} strokeWidth={4.5} />
      ) : (
        <g transform={`translate(${top[0]} ${top[1]}) rotate(${t * 20 * abre})`}>
          {Array.from({ length: 6 }).map((_, i) => (
            <path key={i} transform={`rotate(${i * 60})`} d={circuloMano(0, -r * 0.62, r * 0.42, semilla + i, 0.1)} fill={`url(#lapiz-${color})`} stroke={GRAFITO} strokeWidth={4} />
          ))}
          <path d={circuloMano(0, 0, r * 0.32, semilla + 9, 0.15)} fill="url(#lapiz-amarillo)" stroke={GRAFITO} strokeWidth={4} />
        </g>
      )}
    </g>
  );
};

/** Sol. `dibujado` 0..1 (se dibuja), `tachado` 0..1 (rayas encima), `color` 0/1, `salta` (rebote al compás). */
export const Sol: React.FC<{ color: number; t: number; tachado?: number; dibujado?: number; salta?: number }> = ({ color, t, tachado = 1, dibujado = 1, salta = 0 }) => {
  const [x, y] = [1650, 180 - salta * 30];
  if (dibujado <= 0) return null;
  return (
    <g>
      {dibujado > 0.6 && Array.from({ length: 10 }).map((_, i) => {
        const a = (i / 10) * Math.PI * 2 + t * 0.6 * color;
        const l = 22 + 14 * color * (0.5 + 0.5 * Math.sin(t * 6 + i)) + salta * 20;
        return <Trazo key={i} d={`M${x + Math.cos(a) * 78} ${y + Math.sin(a) * 78} L${x + Math.cos(a) * (78 + l)} ${y + Math.sin(a) * (78 + l)}`} c={color > 0.5 ? LAPICES.naranja : GRAFITO} w={5} />;
      })}
      <path d={circuloMano(x, y, 62, 77)} fill={color > 0.5 ? "url(#lapiz-amarillo)" : "none"} stroke={GRAFITO} strokeWidth={5}
        pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - Math.min(1, dibujado / 0.6)} />
      {color > 0.5 && (
        <g>
          <Trazo d={abierta([[x - 26, y - 4], [x - 18, y - 14], [x - 10, y - 4]])} w={4} />
          <Trazo d={abierta([[x + 10, y - 4], [x + 18, y - 14], [x + 26, y - 4]])} w={4} />
          <Trazo d={abierta([[x - 22, y + 14], [x, y + 30], [x + 22, y + 14]])} w={4} />
        </g>
      )}
      {/* tachado: rayas de lápiz encima. Al borrarlo queda el fantasma */}
      <g opacity={color > 0.5 ? 0.08 : 1}>
        {Array.from({ length: Math.round(7 * tachado) }).map((_, i) => (
          <Trazo key={i} d={`M${x - 90 + i * 12} ${y + 80 - i * 4} L${x + 50 + i * 8} ${y - 90 + i * 6}`} w={4.5} />
        ))}
      </g>
    </g>
  );
};

export const Arbolito: React.FC<{ p?: number; color?: boolean; x?: number }> = ({ p = 1, color = false, x = 300 }) => {
  const dx = x - 300;
  const dash = p < 1 ? Math.min(1, p * 2) : undefined;
  return (
    <g transform={`translate(${dx} 0)`}>
      <Trazo d={abierta([[300, SUELO], [304, SUELO - 90], [298, SUELO - 170]])} w={6} c={color ? "#6B4A2E" : GRAFITO} dash={dash} />
      {p > 0.3 && <Trazo d={abierta([[302, SUELO - 120], [340, SUELO - 160]])} w={5} />}
      {p > 0.5 && (
        <path d={abierta([[230, SUELO - 180], [215, SUELO - 230], [250, SUELO - 275], [300, SUELO - 290], [350, SUELO - 270], [385, SUELO - 225], [365, SUELO - 180], [320, SUELO - 165], [270, SUELO - 168], [232, SUELO - 182]])}
          fill={color ? "url(#lapiz-verde)" : "none"} stroke={GRAFITO} strokeWidth={5} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - Math.min(1, (p - 0.5) * 2)} />
      )}
    </g>
  );
};

export const Pajaro: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => {
  const a = Math.sin(t * 14) * 14;
  return <Trazo d={abierta([[x - 22 * s, y - (8 + a) * s], [x - 8 * s, y - 2 * s], [x, y + 4 * s], [x + 8 * s, y - 2 * s], [x + 22 * s, y - (8 + a) * s]])} w={4} />;
};

export const Escalera: React.FC<{ x: number; p: number }> = ({ x, p }) => {
  const alto = 560 * p;
  const peldanos = Math.floor(alto / 46);
  return (
    <g>
      <Trazo d={abierta([[x, SUELO], [x - 4, SUELO - alto * 0.5], [x + 3, SUELO - alto]])} w={5} />
      <Trazo d={abierta([[x + 70, SUELO], [x + 74, SUELO - alto * 0.5], [x + 68, SUELO - alto]])} w={5} />
      {Array.from({ length: peldanos }).map((_, i) => (
        <Trazo key={i} d={`M${x} ${SUELO - 30 - i * 46} L${x + 70} ${SUELO - 32 - i * 46 + (azar(i) - 0.5) * 6}`} w={4.5} />
      ))}
    </g>
  );
};

/** Goma de borrar (en la mano). */
export const Goma: React.FC<{ rot?: number; s?: number }> = ({ rot = -20, s = 1 }) => (
  <g transform={`rotate(${rot}) scale(${s})`}>
    <path d="M-30 -48 L26 -50 L30 4 L-28 8 Z" fill="url(#lapiz-rosa)" stroke={GRAFITO} strokeWidth={4.5} strokeLinejoin="round" />
    <Trazo d="M-29 -20 L28 -22" w={3} />
  </g>
);

/** Polvo de goma: migas que caen desde (x, y) mientras se borra. */
export const Polvo: React.FC<{ x: number; y: number; t: number; activo: number }> = ({ x, y, t, activo }) => (
  <g>
    {Array.from({ length: 14 }).map((_, i) => {
      const ph = ((t * 0.9 + azar(i) * 3) % 1.2) / 1.2;
      if (activo <= 0) return null;
      return <path key={i} d={circuloMano(x + (azar(i + 5) - 0.5) * 120 + ph * (azar(i + 9) - 0.5) * 60, y + ph * 260, 3 + (i % 3), 800 + i, 0.1)} fill="#9A9A9A" opacity={activo * (1 - ph)} />;
    })}
  </g>
);

/** "!" dibujado. */
export const Exclama: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Trazo d="M0 -60 L-3 -10" w={7} />
    <circle cx={-3} cy={6} r={5} fill={GRAFITO} />
  </g>
);

/** Corazoncito a lápiz. */
export const Corazon: React.FC<{ x: number; y: number; s?: number; c?: Lapiz; relleno?: boolean }> = ({ x, y, s = 1, c = "rojo", relleno = true }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 18 C-30 -4 -26 -30 -8 -26 C-2 -25 0 -18 0 -14 C0 -18 2 -25 8 -26 C26 -30 30 -4 0 18 Z"
    fill={relleno ? `url(#lapiz-${c})` : "none"} stroke={GRAFITO} strokeWidth={4} strokeLinejoin="round" />
);

/** Nube dibujada a lápiz (contorno de rulos redondos). `p` 0..1 se dibuja. */
export const NubeLapiz: React.FC<{ x: number; y: number; w: number; p?: number; color?: Lapiz }> = ({ x, y, w, p = 1, color }) => {
  // base plana y rulos (arcos) por arriba: el del medio más alto
  const n = 4;
  const izq = x - w / 2, base = y + w * 0.08;
  const paso = w / n;
  let d = `M${izq.toFixed(1)} ${base.toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const r = paso * 0.51;
    d += ` A${r.toFixed(1)} ${(r * 0.95).toFixed(1)} 0 1 1 ${(izq + paso * (i + 1)).toFixed(1)} ${(base - (i === n - 1 ? 0 : paso * 0.05)).toFixed(1)}`;
  }
  d += ` Q${(x + w / 2 + paso * 0.25).toFixed(1)} ${(base + paso * 0.35).toFixed(1)} ${x.toFixed(1)} ${(base + paso * 0.3).toFixed(1)}`;
  d += ` Q${(izq - paso * 0.25).toFixed(1)} ${(base + paso * 0.35).toFixed(1)} ${izq.toFixed(1)} ${base.toFixed(1)}`;
  return (
    <path d={d} fill={color && p >= 1 ? `url(#lapiz-${color})` : "none"} stroke={GRAFITO} strokeWidth={5} strokeLinejoin="round"
      pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />
  );
};
