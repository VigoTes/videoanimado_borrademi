import { Composition } from "remotion";
import { DURACION } from "./comun/tiempos";
import { Guion1Lagrimas } from "./guion1-nubecita/Escena5Lagrimas";
import { Guion1LagrimasV2 } from "./guion1-nubecita/v2/Escena5Lagrimas";
import { Guion1Completo } from "./guion1-nubecita/v2/Completo";
import { Guion2Lagrimas } from "./guion2-estrellas/Escena5Lagrimas";
import { Guion2Completo } from "./guion2-estrellas/v2/Completo";
import { Guion2LagrimasV2 } from "./guion2-estrellas/v2/Escena5Lagrimas";
import { DURACION_PRUEBA, Guion3Lagrimas } from "./guion3-palitos/Escena5Lagrimas";
import { Guion3Completo } from "./guion3-palitos/Completo";

export const FPS = 30;

// Pruebas: solo la escena 5 ("¡LÁGRIMAS!") de cada guion, sin audio todavía.
export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Guion1-Lagrimas" component={Guion1Lagrimas} durationInFrames={300} fps={FPS} width={1920} height={1080} />
    <Composition id="Guion2-Lagrimas" component={Guion2Lagrimas} durationInFrames={300} fps={FPS} width={1920} height={1080} />
    <Composition id="Guion1-Lagrimas-v2" component={Guion1LagrimasV2} durationInFrames={300} fps={FPS} width={1920} height={1080} />
    <Composition id="Guion2-Lagrimas-v2" component={Guion2LagrimasV2} durationInFrames={300} fps={FPS} width={1920} height={1080} />
    <Composition id="Guion1-Completo" component={Guion1Completo} durationInFrames={Math.round(DURACION * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="Guion2-Completo" component={Guion2Completo} durationInFrames={Math.round(DURACION * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="Guion3-Lagrimas" component={Guion3Lagrimas} durationInFrames={DURACION_PRUEBA * FPS} fps={FPS} width={1920} height={1080} />
    <Composition id="Guion3-Completo" component={Guion3Completo} durationInFrames={Math.round(DURACION * FPS)} fps={FPS} width={1920} height={1080} />
  </>
);
