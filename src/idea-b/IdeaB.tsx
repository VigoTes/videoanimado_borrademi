import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/Fredoka";
import { Personajito } from "../comun/Personajito";

const { fontFamily } = loadFont();

// IDEA B — placeholder. Aquí irá el guion 2.
export const IdeaB: React.FC = () => {
  const frame = useCurrentFrame();
  const titulo = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 30%, #3d2c6b, #14102b)" }}>
      {Array.from({ length: 40 }).map((_, i) => (
        <div key={i} style={{
          position: "absolute", left: (i * 157) % 1920, top: (i * 89) % 700,
          width: 8, height: 8, borderRadius: 4, background: "#fff7c2",
          opacity: 0.4 + 0.6 * Math.abs(Math.sin(frame / 10 + i)),
        }} />
      ))}
      <div style={{
        position: "absolute", right: 200, top: 100, width: 180, height: 180,
        borderRadius: "50%", background: "#fff3b0", boxShadow: "0 0 80px #fff3b0",
      }} />
      <Personajito color="#ffd6a5" />
      <h1 style={{
        fontFamily, fontSize: 110, color: "#fff3b0", textAlign: "center",
        marginTop: 360, opacity: titulo,
      }}>Idea B</h1>
    </AbsoluteFill>
  );
};
