import { Composition } from "remotion";
import { IdeaA } from "./idea-a/IdeaA";
import { IdeaB } from "./idea-b/IdeaB";

// Cuando tengas la canción: ponla en public/audio/ y ajusta DURACION_SEG
export const FPS = 30;
const DURACION_SEG = 10;

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="IdeaA"
      component={IdeaA}
      durationInFrames={DURACION_SEG * FPS}
      fps={FPS}
      width={1920}
      height={1080}
    />
    <Composition
      id="IdeaB"
      component={IdeaB}
      durationInFrames={DURACION_SEG * FPS}
      fps={FPS}
      width={1920}
      height={1080}
    />
  </>
);
