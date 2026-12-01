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
- `src/comun/`: piezas compartidas: `anim.ts` (easing easeInOutCubic/easeOutBack, `tw`, `azar`, `respirar`, `parpadeo`), `cara.tsx` (ojos con 2 brillos, bocas, mejillas, brazos, formas sombreadas), `Letra.tsx` (letra en pantalla con Fredoka), `formas.tsx` (destellos, corazones).
- `src/guion1-nubecita/`: personajes (Copito, Pío, Nube) y escenas del guion 1.
- `src/guion2-estrellas/`: personajes (Mochi, Lumi, Frasco) y escenas del guion 2.
- `public/audio/`: aquí va la canción (`borra-de-mi.mp3`). Se usa con `<Audio src={staticFile("audio/borra-de-mi.mp3")} />`.
- `out/`: renders (ignorado por git).

## Comandos

- `npm run studio`: abre el editor de Remotion en el navegador.
- `npx remotion render src/index.ts <IdComposicion> out/<nombre>.mp4`: exporta a MP4.
- `npx remotion still src/index.ts <IdComposicion> out/x.png --frame=N`: exporta un frame suelto (útil para revisar).
- `npm run typecheck`

## Estado actual

- Hay pruebas de una sola escena por guion: la **Escena 5 ("¡LÁGRIMAS!", subidón épico)**, con un poco del crescendo previo. Composiciones `Guion1-Lagrimas` y `Guion2-Lagrimas`. Todavía sin audio: el "LÁ" está fijado en el frame 96 (3.2 s).
- Pendiente: el audio real, las marcas de tiempo (la tabla de los guiones está vacía y hay que proponerlas y confirmarlas con el usuario), que el usuario elija la idea, y el resto de las escenas.
