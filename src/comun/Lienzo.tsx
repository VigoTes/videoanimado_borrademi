import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DefsRudo, escalonar, TexturaPapel } from "./rudo";

/**
 * Lienzo común de la estética v2: <svg> 1920×1080, filtros, trazo que hierve y textura.
 * `children` recibe el tiempo en segundos (escalonado en 2s) relativo al inicio de la secuencia + `desde`.
 */
export const Lienzo: React.FC<{
  fondo: string; desde: number; defs?: React.ReactNode; grano?: number; papel?: number;
  children: (t: number) => React.ReactNode; encima?: (t: number) => React.ReactNode;
}> = ({ fondo, desde, defs, grano, papel, children, encima }) => {
  const frame = useCurrentFrame();
  const t = desde + escalonar(frame, 2) / 30;
  return (
    <AbsoluteFill style={{ background: fondo }}>
      <svg viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
        <defs>
          <DefsRudo frame={frame} />
          {defs}
        </defs>
        <g filter="url(#hervir)">{children(t)}</g>
        <TexturaPapel grano={grano} papel={papel} />
        {encima?.(t)}
      </svg>
    </AbsoluteFill>
  );
};
