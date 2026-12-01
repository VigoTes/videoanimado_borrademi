import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

// Personaje "dibujito" simple en SVG: rebota, parpadea y se sonroja.
export const Personajito: React.FC<{ color?: string; x?: number; retraso?: number }> = ({
  color = "#ffb3c7",
  x = 0,
  retraso = 0,
}) => {
  const frame = useCurrentFrame() - retraso;
  const { fps } = useVideoConfig();

  const entrada = spring({ frame, fps, config: { damping: 9 } });
  const rebote = Math.abs(Math.sin(frame / 8)) * 30;
  const aplastar = 1 + Math.sin(frame / 4) * 0.04;
  const parpadeo = frame % 75 < 4 ? 0.1 : 1;
  const mejillas = interpolate(Math.sin(frame / 15), [-1, 1], [0.4, 0.9]);

  return (
    <svg
      width={320}
      height={320}
      viewBox="0 0 200 200"
      style={{
        position: "absolute",
        left: `calc(50% - 160px + ${x}px)`,
        bottom: 140 + rebote,
        transform: `scale(${entrada}) scaleY(${aplastar})`,
        transformOrigin: "bottom center",
      }}
    >
      <ellipse cx="100" cy="190" rx="60" ry="8" fill="#0002" />
      <path d="M30 120 Q30 40 100 40 Q170 40 170 120 Q170 185 100 185 Q30 185 30 120Z"
        fill={color} stroke="#5a3d4a" strokeWidth="5" />
      <ellipse cx="75" cy="105" rx="9" ry={13 * parpadeo} fill="#3b2530" />
      <ellipse cx="125" cy="105" rx="9" ry={13 * parpadeo} fill="#3b2530" />
      <circle cx="78" cy="99" r="3.5" fill="#fff" opacity={parpadeo} />
      <circle cx="128" cy="99" r="3.5" fill="#fff" opacity={parpadeo} />
      <ellipse cx="58" cy="130" rx="13" ry="7" fill="#ff6f91" opacity={mejillas} />
      <ellipse cx="142" cy="130" rx="13" ry="7" fill="#ff6f91" opacity={mejillas} />
      <path d="M88 128 Q100 142 112 128" fill="none" stroke="#3b2530" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
};
