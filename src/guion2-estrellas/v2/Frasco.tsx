import { azar } from "../../comun/anim";
import { blob } from "../../comun/rudo";
import { TINTA as T } from "./colores";

/** Frasco v2: vidrio irregular con lágrimas de luz. */
export const Frasco: React.FC<{ f: number; x: number; y: number; brillo: number; rayos: number; corcho: boolean }> = ({ f, x, y, brillo, rayos, corcho }) => {
  const vidrio = "M-40 -48 Q-46 0 -42 40 Q-38 58 0 58 Q40 58 42 38 Q46 0 38 -48 Z";
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx={0} cy={0} r={95 * brillo} fill="url(#glowLagrimaV2)" />
      {rayos > 0 && Array.from({ length: 7 }).map((_, i) => {
        const a = -Math.PI / 2 + (i - 3) * 0.28;
        const l = 70 + 70 * rayos + (Math.floor(f / 2) % 2) * 14;
        return <line key={i} x1={Math.cos(a) * 40} y1={-70 + Math.sin(a) * 10} x2={Math.cos(a) * l} y2={-70 + Math.sin(a) * l}
          stroke="#DFF4FF" strokeWidth={7} strokeLinecap="round" opacity={rayos} />;
      })}
      <path d={vidrio} fill="#BFE6FF" fillOpacity={0.35} />
      {Array.from({ length: 7 }).map((_, i) => {
        const cx = -24 + azar(i) * 48 + Math.sin(f / 9 + i) * 4, cy = -26 + azar(i + 9) * 70 + Math.cos(f / 11 + i) * 5;
        return (
          <g key={i} opacity={Math.min(1, brillo)}>
            <circle cx={cx} cy={cy} r={14} fill="url(#glowLagrimaV2)" />
            <path d={blob(cx, cy, 5, 6.5, i + 600, 0.15, 6)} fill="#FFFFFF" />
          </g>
        );
      })}
      <path d={vidrio} fill="none" stroke={T} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-26 -50 L-26 -66 L26 -66 L26 -50" fill="#BFE6FF" fillOpacity={0.35} stroke={T} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-26 -30 Q-30 4 -24 34" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.85} />
      {corcho && <path d={blob(0, -78, 25, 15, 650, 0.12, 8)} fill="#C08A5A" stroke={T} strokeWidth={6} />}
    </g>
  );
};
