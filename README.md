# Videoclip animado — pruebas de 2 ideas

Hecho con [Remotion](https://www.remotion.dev): animaciones en HTML/CSS/SVG (React) que se renderizan a MP4.

## Comandos
- `npm run studio` — abre el editor en el navegador (preview en vivo, línea de tiempo, scrub frame a frame)
- `npm run render:a` → `out/idea-a.mp4`
- `npm run render:b` → `out/idea-b.mp4`
- `npm run typecheck`

## Estructura
- `src/Root.tsx` — composiciones (duración, fps, resolución)
- `src/idea-a/`, `src/idea-b/` — cada idea del videoclip
- `src/comun/` — personajes y piezas compartidas
- `public/audio/` — aquí va la canción (se usa con `<Audio src={staticFile("audio/cancion.mp3")} />`)
