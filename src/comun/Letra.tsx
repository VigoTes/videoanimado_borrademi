import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/google-fonts/Fredoka";
import { easeOutBack, tw } from "./anim";
import { Destello } from "./formas";

const { fontFamily } = loadFont();

/** Frase de la letra en el tercio inferior: fade + rebote; "grande" para LÁGRIMAS. */
export const Letra: React.FC<{
  texto: string; desde: number; hasta: number; grande?: boolean;
  color?: string; sombra: string; destello?: string; borde?: string;
}> = ({ texto, desde, hasta, grande = false, color = "#fff", sombra, destello = "#fff", borde }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < desde || f > hasta) return null;
  const local = f - desde;
  const entra = grande
    ? spring({ frame: local, fps, config: { damping: 6, stiffness: 160 } })
    : tw(local, [0, 10], [0, 1], easeOutBack);
  const op = Math.min(tw(local, [0, 5], [0, 1]), tw(f, [hasta - 10, hasta], [1, 0]));
  const yTexto = grande ? 850 : 930;

  return (
    <AbsoluteFill>
      {grande && (
        <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, opacity: op }}>
          {Array.from({ length: 10 }).map((_, i) => {
            const a = (i / 10) * Math.PI * 2 + f / 40;
            const pulso = 0.6 + 0.4 * Math.sin(f / 5 + i * 1.3);
            return (
              <Destello key={i} x={960 + Math.cos(a) * 560 * entra} y={yTexto + Math.sin(a) * 120 * entra}
                r={22 * pulso * Math.min(entra, 1)} color={destello} rot={f * 3 + i * 20} />
            );
          })}
        </svg>
      )}
      <div style={{
        position: "absolute", left: 0, right: 0, top: yTexto, transform: `translateY(-50%) scale(${0.5 + 0.5 * entra})`,
        textAlign: "center", fontFamily, fontWeight: 700, fontSize: grande ? 200 : 84, color, opacity: op,
        textShadow: sombra, WebkitTextStroke: borde ? `${grande ? 16 : 10}px ${borde}` : undefined, paintOrder: "stroke fill", letterSpacing: grande ? 8 : 1, lineHeight: 1,
      }}>
        {texto}
      </div>
    </AbsoluteFill>
  );
};
