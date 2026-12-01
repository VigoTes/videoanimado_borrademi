import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/Fredoka";
import { Personajito } from "../comun/Personajito";

const { fontFamily } = loadFont();

// IDEA A — placeholder. Aquí irá el guion 1.
export const IdeaA: React.FC = () => {
  const frame = useCurrentFrame();
  const titulo = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: "linear-gradient(#bde0fe, #ffe5ec)" }}>
      {[0, 1, 2].map((i) => (
        <div key={i} style={{
          position: "absolute", top: 80 + i * 90,
          left: ((frame * (1 + i * 0.5) + i * 600) % 2300) - 300,
          width: 220, height: 70, borderRadius: 50, background: "white", opacity: 0.9,
        }} />
      ))}
      <AbsoluteFill style={{ background: "#b9fbc0", top: "80%" }} />
      <Personajito color="#ffb3c7" x={-200} />
      <Personajito color="#cdb4db" x={200} retraso={10} />
      <h1 style={{
        fontFamily, fontSize: 110, color: "#5a3d4a", textAlign: "center",
        marginTop: 360, opacity: titulo,
      }}>Idea A</h1>
    </AbsoluteFill>
  );
};
