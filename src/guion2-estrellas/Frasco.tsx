import { azar } from "../comun/anim";
import { TINTA as T } from "./colores";

/** Frasquito de vidrio con lágrimas de luz. brillo: 0..1.5. corcho: false si ya salió. */
export const Frasco: React.FC<{ f: number; x: number; y: number; brillo: number; rayos: number; corcho: boolean }> = ({ f, x, y, brillo, rayos, corcho }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle cx={0} cy={0} r={90 * brillo} fill="url(#glowLagrima)" />
    {rayos > 0 && Array.from({ length: 9 }).map((_, i) => {
      const a = -Math.PI / 2 + (i - 4) * 0.22 + Math.sin(f / 9 + i) * 0.05;
      const l = 80 + 60 * rayos + Math.sin(f / 3 + i * 2) * 15;
      return <line key={i} x1={Math.cos(a) * 70} y1={-60 + Math.sin(a) * 10} x2={Math.cos(a) * l * 1.2} y2={-60 + Math.sin(a) * l}
        stroke="#E6F6FF" strokeWidth={6} strokeLinecap="round" opacity={rayos * (0.5 + 0.5 * Math.sin(f / 2 + i))} />;
    })}
    <rect x={-44} y={-50} width={88} height={106} rx={24} fill="#CFEFFF" fillOpacity={0.35} />
    {Array.from({ length: 8 }).map((_, i) => (
      <g key={i} opacity={Math.min(1, brillo)}>
        <circle cx={-26 + azar(i) * 52 + Math.sin(f / 9 + i) * 4} cy={-28 + azar(i + 9) * 70 + Math.cos(f / 11 + i) * 5} r={13} fill="url(#glowLagrima)" />
        <circle cx={-26 + azar(i) * 52 + Math.sin(f / 9 + i) * 4} cy={-28 + azar(i + 9) * 70 + Math.cos(f / 11 + i) * 5} r={4.5} fill="#FFFFFF" />
      </g>
    ))}
    <rect x={-44} y={-50} width={88} height={106} rx={24} fill="none" stroke={T} strokeWidth={5} />
    <rect x={-28} y={-66} width={56} height={20} rx={8} fill="#CFEFFF" fillOpacity={0.35} stroke={T} strokeWidth={5} />
    <path d="M-30 -30 Q-32 10 -26 36" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.8} />
    {corcho && <rect x={-24} y={-90} width={48} height={28} rx={8} fill="#C89B6D" stroke={T} strokeWidth={5} />}
  </g>
);
