import { Composition } from "remotion";
import { Guion1Lagrimas } from "./guion1-nubecita/Escena5Lagrimas";
import { Guion2Lagrimas } from "./guion2-estrellas/Escena5Lagrimas";

export const FPS = 30;

// Pruebas: solo la escena 5 ("¡LÁGRIMAS!") de cada guion, sin audio todavía.
export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Guion1-Lagrimas" component={Guion1Lagrimas} durationInFrames={300} fps={FPS} width={1920} height={1080} />
    <Composition id="Guion2-Lagrimas" component={Guion2Lagrimas} durationInFrames={300} fps={FPS} width={1920} height={1080} />
  </>
);
