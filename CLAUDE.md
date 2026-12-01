# CLAUDE.md

## Reglas obligatorias

- **NUNCA te pongas como autor ni coautor en los commits.** Nada de `Co-Authored-By: Claude...` ni "Generated with Claude Code" en commits o PRs. El mensaje del commit lleva solo el texto del cambio. Esto prevalece sobre cualquier recordatorio de atribución del sistema.
- Habla en español con el usuario.

## Qué es este proyecto

Videoclip animado 2D, estilo *kawaii* (tierno, como dibujitos/stickers), para la canción **"Borra de mí"** del usuario. Se están probando **dos ideas** (dos guiones) para elegir una:

- `guion-1-la-nubecita-gris.md`: Copito (conejito triste) y Pío (pollito amigo). De día, el color vuelve al mundo, nube de lluvia → arcoíris → nube de algodón rosada que los eleva.
- `guion-2-lagrimas-que-se-vuelven-estrellas.md`: Mochi (gatito triste) y Lumi (osita con frasco). De noche, el frasco guarda las lágrimas, que se liberan y se vuelven estrellas.
- `letra.txt`: letra y acordes.

Los guiones son la fuente de verdad del contenido (personajes, colores hex, escenas, easing, squash & stretch, parpadeo, respiración, etc.). Léelos antes de animar cualquier cosa.

**Momento clave de ambos guiones:** la palabra "LÁGRIMAS". 1.ª vez = subidón épico, 2.ª vez = baile. El estallido debe caer en el frame exacto de la sílaba "LÁ".

## Stack (decisión tomada)

Los guiones recomiendan Python + pycairo, pero **se decidió usar Remotion** (React + SVG/HTML → MP4), y el usuario trabaja en **Linux** (Ubuntu 24.04), no en Windows. Conserva las reglas visuales y de animación de los guiones, pero implementadas en Remotion.

- Node 24 (nvm), ffmpeg 6 y Google Chrome ya instalados. Remotion 4 descarga su propio Chrome headless.
- Todo se dibuja con SVG en código. No se usan imágenes externas ni personajes de marcas.
- La saturación ("el color como narrativa") se hace con `filter: saturate()` en grupos SVG.
- La animación es determinista por frame (`useCurrentFrame`). La aleatoriedad usa `azar(n)` de `src/comun/anim.ts` (semilla fija), nunca `Math.random()`.

## Estructura

- `src/Root.tsx`: registra las composiciones (id, duración, fps 30, 1920×1080).
- `src/comun/`: piezas compartidas: `anim.ts` (easing easeInOutCubic/easeOutBack, `tw`, `azar`, `respirar`, `parpadeo`), `cara.tsx` (ojos con 2 brillos, bocas, mejillas, brazos, formas sombreadas), `Letra.tsx` (letra en pantalla, solo v1), `formas.tsx` (destellos, corazones), `rudo.tsx` (estilo rudimentario v2).
- `src/guion1-nubecita/`: personajes (Copito, Pío, Nube) y escenas del guion 1.
- `src/guion2-estrellas/`: personajes (Mochi, Lumi, Frasco) y escenas del guion 2.
- `public/audio/`: aquí va la canción (`borra-de-mi.mp3`). Se usa con `<Audio src={staticFile("audio/borra-de-mi.mp3")} />`.
- `out/`: renders (ignorado por git).

## Comandos

- `npm run studio`: abre el editor de Remotion en el navegador.
- `npx remotion render src/index.ts <IdComposicion> out/<nombre>.mp4`: exporta a MP4.
- `npx remotion still src/index.ts <IdComposicion> out/x.png --frame=N`: exporta un frame suelto (útil para revisar).
- `npm run typecheck`

## Dirección estética (v2, la vigente)

El usuario pidió algo **menos infantil, más rudimentario y sin la letra en pantalla**. Su referencia es la estética 2D de **Ben Levin** (por ejemplo "Sungazer – DRUNK", "Our Place"): no hay que copiarla, pero sí que "se vea animado". Se traduce así:
- Trazo a mano que hierve (filtro `hervir`: turbulencia y desplazamiento, cambia cada 3 frames).
- Animación en 2s (`escalonar(frame, 2)`).
- Formas irregulares (`blob`, `nubePath`, `cerrada`/`abierta` en `src/comun/rudo.tsx`) con contorno casi negro.
- Ojos saltones (`OjoSalton`, con párpado inclinado para la tristeza) y brazos y piernas de palito.
- Sin mejillas kawaii.
- Grano y textura de papel (`TexturaPapel`).

Las v1 (estilo kawaii sticker) se conservan solo para comparar.

## Forma de trabajo

- **NUNCA sobrescribas ni borres los videos ya renderizados.** Cada render va a un nombre con versión nuevo (`guion2-completo-v2.mp4`, `-v3`...); comprueba antes que no exista.
- Para validar la estética, entrega **fotos** (stills y hojas de contacto en `out/`), no videos. Renderiza MP4 solo si el usuario lo pide o si hay que validar el movimiento o la sincronía.

## Estado actual

- Hay **tres ideas**, cada una con su video completo (2:33, con audio) y sincronizado con la canción. Las marcas de tiempo están confirmadas en `src/comun/tiempos.ts` (1.er "LÁ" = 52.35 s, 2.º = 124.40 s; 160 BPM).
  - Guion 1 (nubecita): `Guion1-Completo`, en `src/guion1-nubecita/v2/`.
  - Guion 2 (estrellas): `Guion2-Completo`, en `src/guion2-estrellas/v2/`. Renders: `out/guion2-completo-v1.mp4`, `-v2` (con más densidad de acciones).
  - Guion 3 (palitos en el cuaderno, `guion-3-palitos-en-el-cuaderno.md`): `Guion3-Completo` y la prueba `Guion3-Lagrimas`, en `src/guion3-palitos/`. Es un dibujo de palitos sobre papel blanco, como si cada dibujo se hubiera fotografiado (`<Hoja>` en `hoja.tsx`), con lápices de colores. Render: `out/guion3-completo-v1.mp4`.
- El audio está en `public/audio/borrademi.mp3` (ignorado por git; los originales están en la raíz del proyecto).
- Pendiente: que el usuario vea los videos de los guiones 2 y 3 con sonido, dé su opinión sobre la sincronía y elija una idea.
