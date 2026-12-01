# Videoclip animado: "Borra de mí". Guion 2: Lágrimas que se vuelven estrellas

> Este documento es un encargo para Claude Code. Describe un videoclip animado en 2D, estilo *kawaii*, para la canción "Borra de mí". Léelo completo antes de empezar y sigue el **Plan de trabajo** del final.

---

## 1. Configuración (editar antes de ejecutar)

| Parámetro | Valor |
|---|---|
| Archivo de audio | `borra-de-mi.mp3` (en la misma carpeta que este guion) |
| Formato | **1920×1080 horizontal** (para Reels/TikTok cambiar a 1080×1920 y recomponer los planos en vertical) |
| FPS | 30 |
| Mostrar la letra en pantalla | Sí |
| BPM | *(dejar vacío: se detecta del audio)* |
| Archivo de salida | `borra-de-mi_estrellas.mp4` |

### Marcas de tiempo de la canción

Llenar con el tiempo exacto (mm:ss.s) en que **empieza** cada frase. Si la tabla está vacía, Claude Code debe analizar el audio (energía, onsets, picos), **proponer** las marcas y confirmarlas con el usuario antes de renderizar.

| Momento | Tiempo |
|---|---|
| Inicio de la intro instrumental | 00:00.0 |
| "Borra de mí" (1.ª vez) | |
| "Cuida de mí" (1.ª vez) | |
| "Siembra por mí" (1.ª vez) | |
| "Para por fin" (1.ª vez) | |
| **"Lágrimas" (1.ª vez): subidón épico** | |
| Fin del subidón / interludio (si existe) | |
| "Borra de mí" (2.ª vez) | |
| "Cuida de mí" (2.ª vez) | |
| "Siembra por mí" (2.ª vez) | |
| "Para por fin" (2.ª vez) | |
| **"Lágrimas" (2.ª vez): baile** | |
| Fin de la canción | |

> Si la canción tiene partes que no aparecen aquí (un puente, más repeticiones, un instrumental largo), pregúntale al usuario cómo encajarlas antes de inventar escenas nuevas.

---

## 2. La canción

### Letra

```
Borra de mí
lo malo

Cuida de mí
despacio

Siembra por mí
este llanto

para por fin
ser algo
más que
lágrimas
```

Acordes de la intro: `DMaj7 Gm A# C` / `DMaj7 Bm C#`. Estrofa: alterna `DMaj7` y `Em`, y sube a `A` en "más que" antes de resolver en `DMaj7` en "lágrimas".

### Sentido emocional (lo más importante)

- La canción trata de estar muy triste y de que llega un amigo que te hace sentir mejor. **El amigo se lleva parte de tu tristeza y te sientes elevado.**
- La palabra **"lágrimas"** es el momento cumbre de la canción:
  - **1.ª vez → subidón épico.** Una explosión de energía, de sentirse bien y de elevarse. Tiene que ser el momento más espectacular del video.
  - **2.ª vez → "ya estoy bien y ahora puedo bailar".** Es alegría festiva y ligera, no épica.
- El estallido visual tiene que caer **en el frame exacto** en que empieza la sílaba "LÁ" de "lágrimas". Es el punto de sincronía más importante del video.

### Idea central de este guion

Las lágrimas no se pierden: el amigo las guarda una por una en un frasco, y en el momento cumbre **se liberan y se convierten en las estrellas** que le faltaban al cielo.

---

## 3. Estilo visual (obligatorio)

**Tierno y lindo, sobre todo.** Animación 2D plana, como un sticker o un cuento infantil, pero de noche y con muchas luces brillantes (glow).

### Reglas de diseño

- Todo se dibuja **con código y en vectores** (formas con antialiasing). No uses imágenes externas ni personajes existentes de ninguna marca o franquicia.
- Formas redondas y gorditas, sin esquinas filosas.
- Contorno suave de color **ciruela oscuro `#3E2F4A`** (nunca negro puro), de unos 5 px a 1080p.
- Sombras planas y suaves. Las luces (lágrimas, estrellas, frasco) llevan un **glow** suave: un halo radial semitransparente.
- Ojos grandes, negros y ovalados, con **2 brillos blancos** (uno grande arriba a la derecha y uno pequeño abajo a la izquierda). De noche, los brillos de los ojos reflejan la luz del frasco.
- Mejillas: óvalos rosados `#FF9EB5` semitransparentes.
- Bocas mínimas: una curvita para sonreír, una "ω" cuando está contento y una curvita invertida cuando está triste.

### Principios de animación

- Nada se mueve de forma lineal (salvo los desplazamientos de fondo constantes). Usa easing **easeInOutCubic** por defecto y **easeOutBack** (con un pequeño rebote al pasarse) para todo lo que aparece.
- **Squash & stretch** en saltos y aterrizajes: antes de saltar se aplasta (alto 0.85, ancho 1.1), en el aire se estira (alto 1.1, ancho 0.92) y al aterrizar vuelve a aplastarse.
- **Respiración** constante de los personajes en reposo: escala vertical 1.00–1.03, con un ciclo de unos 2 s.
- **Parpadeo** aleatorio cada 2.5–4 s (los ojos se cierran unos 4 frames).
- La cola, las orejas y la bufanda siguen el movimiento con un pequeño retraso (*follow-through*).
- Las estrellas **titilan** siempre: el brillo oscila con desfase aleatorio entre ellas.

### Luz como narrativa

El personaje triste **empieza desaturado y apagado**, y el cielo empieza **sin ninguna estrella**. Con cada frase hay un poco más de luz. En el primer "lágrimas" el cielo se llena de estrellas, la luna se enciende y el personaje recupera todo su color. Cada elemento tiene un parámetro de saturación y de brillo que se interpola en el tiempo.

### Letra en pantalla (si está activada)

- Tipografía redondeada (por ejemplo **Fredoka** o **Nunito**, de Google Fonts, con licencia OFL).
- Blanca con un glow suave, centrada en el tercio inferior. Cada frase aparece con un fade y un pequeño rebote, y se desvanece al terminar.
- En **"LÁGRIMAS"** (las dos veces) la palabra aparece grande, brillante y con destellos de estrella.

---

## 4. Personajes

### Mochi: el gatito triste

- Gatito chibi: cabeza grande y cuerpo pequeño (proporción cabeza:cuerpo ≈ 1:1).
- Orejas triangulares redondeadas y cola larga que expresan su ánimo: **orejas hacia atrás y cola caída** cuando está triste, y **orejas paradas y cola en forma de signo de interrogación** cuando está feliz.
- Color final: crema `#FFF3E2`, interior de las orejas rosado `#F9B9CB`.
- Color inicial: gris azulado apagado `#9EA3B5`.
- Bigotes cortitos (3 por lado).

### Lumi: la osita amiga

- Osita redondita color miel `#F2C38B`, con el hocico más claro `#FFE6C7` y orejitas redondas.
- Lleva una **bufanda rosada** `#FF8FAB` con las puntas al viento.
- Carga un **frasquito de vidrio** con tapa de corcho (vidrio celeste translúcido con reflejo blanco).
- Es tranquila, dulce y se mueve con suavidad.
- **Siempre está a todo color.**

### Paleta del escenario

| Elemento | Color |
|---|---|
| Cielo nocturno | degradado `#1F2150` (arriba) → `#3A3577` (horizonte) |
| Colina | `#2E4A62`, borde iluminado `#4A6B85` |
| Árbol solitario | tronco `#4A3B52`, copa `#2F5E5A` |
| Lágrimas | `#BDE7FF` con glow |
| Estrellas | `#FFF6B8` con glow |
| Luna apagada | `#8D8FA8` |
| Luna encendida | `#FFF2B3` con glow grande |
| Estrellas fugaces | estela de `#FFFFFF` a transparente |

---

## 5. Guion escena por escena

### Escena 0: Intro instrumental

- **Plano:** general. Es de noche, **el cielo está vacío, sin estrellas**, y la luna está apagada y gris.
- Mochi está sentado de espaldas en la cima de una colina, junto a un árbol solitario. Tiene la cola caída.
- Cada lágrima que cae es una **gotita que brilla tenue**, y se apaga al tocar el suelo.
- En el cambio de acordes de la intro (`Bm C#`), Lumi aparece caminando por la colina con su frasquito vacío y ve a Mochi.

### Escena 1: "Borra de mí / lo malo"

- Sobre la cabeza de Mochi flota una **nubecita oscura** pequeña.
- Lumi se sienta a su lado y, con la patita, **le seca las lágrimas** de las mejillas con cariño.
- La nubecita oscura **se disuelve en humito** que se desvanece.
- Mochi gira un poquito la cabeza hacia Lumi. Saturación y brillo: 0% → 15%.

### Escena 2: "Cuida de mí / despacio"

- Lumi se quita **su bufanda rosada** y se la pone a Mochi alrededor del cuello.
- Todo en esta escena es **lento y suave**, como dice la letra.
- Mochi se acurruca contra Lumi.
- Primer toque de color: **las mejillas de Mochi se ponen rosadas**. Saturación: 15% → 35%.

### Escena 3: "Siembra por mí / este llanto"

- Mochi todavía suelta algunas lagrimitas. Lumi **destapa el frasco** y las atrapa una por una en el aire.
- Cada lágrima que entra en el frasco **brilla más fuerte** con un pequeño destello (tintineo visual), y el frasco se va **llenando de luz**.
- La luz del frasco empieza a iluminar sus caritas desde abajo. Saturación: 35% → 50%.

### Escena 4: "Para por fin / ser algo / más que…" (crescendo)

- **Anticipación:** todo se carga de energía antes del estallido.
- El frasco **brilla cada vez más y vibra**, con rayos de luz que se escapan por la tapa.
- Lumi le entrega el frasco a Mochi y **los dos lo sostienen juntos**.
- La cámara hace un **zoom-in lento** hacia ellos y el frasco.
- En "más que", Mochi pone la patita sobre el corcho. Pausa mínima de anticipación (6–8 frames).

### Escena 5: "¡LÁGRIMAS!" (1.ª vez, el subidón épico) ⭐

En el frame exacto de "LÁ":

1. Mochi **destapa el frasco** y sale un **chorro de luces disparado hacia el cielo**, con un flash suave.
2. Las luces suben y **estallan como fuegos artificiales suaves**: cada una se convierte en una **estrella** y llenan el cielo en cascada.
3. Varias **estrellas fugaces** cruzan la pantalla.
4. Un grupo de estrellas se acomoda formando un **corazón** (constelación con líneas tenues entre los puntos).
5. **La luna se enciende** con un glow grande y una carita sonriente que abre los ojos.
6. Mochi recupera todo su color y **sus orejas y su cola se paran** con un rebote.
7. Los dos **empiezan a flotar** y se elevan hacia las estrellas. La cámara sube con ellos y la colina queda abajo.

Mantén la energía alta mientras dure el subidón de la música. Es el momento más espectacular del video.

### Escena 6: Interludio (si existe)

- Flotan entre las estrellas, girando despacio como en gravedad cero.
- Es un plano amplio y en calma. Se toman de las patitas y se ríen.

### Escena 7: Segunda parte, "ya estoy bien"

Aterrizan sobre la **luna creciente**, que les sirve de plataforma o columpio. Ahora **Mochi es el que actúa**: los papeles se invierten.

| Frase | Acción |
|---|---|
| "Borra de mí / lo malo" | Mochi **sopla** la última nubecita oscura del cielo, que se deshace en polvo de estrellas. |
| "Cuida de mí / despacio" | Mochi le **devuelve la bufanda** a Lumi y se la acomoda con cariño. Lumi se sonroja. |
| "Siembra por mí / este llanto" | Los dos lanzan estrellitas que se pegan en el cielo y forman **dos constelaciones nuevas: un gatito y una osita**, hechas de puntos y líneas. |
| "Para por fin / ser algo / más que" | Empiezan a mover la cabeza y a balancear las piernas al ritmo. La anticipación es más corta y juguetona que en la primera parte. |

### Escena 8: "¡LÁGRIMAS!" (2.ª vez, el baile) 💃

- Estallido **festivo y ligero**: lluvia de estrellitas pequeñas, sin flash fuerte.
- **Mochi y Lumi bailan sobre la luna**, sincronizados con el BPM: rebotes en cada tiempo, giros, bracitos arriba y saltos alternados (uno sube cuando el otro baja).
- **Las estrellas parpadean al ritmo**: todas brillan más en cada tiempo fuerte.
- **Una estrella fugaz cruza en cada compás**, alternando la dirección.
- La luna se mece como un columpio al compás.
- Varía los pasos cada 2 compases para que el baile no se vea repetitivo.

### Escena 9: Final

- La música baja y los movimientos se hacen lentos.
- Mochi y Lumi se sientan en el borde de la luna, **con las piernas colgando**, mirando el cielo lleno de estrellas. Mochi apoya la cabeza en Lumi.
- La cámara se aleja despacio hasta que la luna se ve pequeña entre todas las estrellas.
- Aparece el título **"Borra de mí"** en tipografía redondeada y brillante.
- Fundido a azul noche.

---

## 6. Especificaciones técnicas

- **Stack recomendado:** Python 3.10+ con **pycairo** (vectores con antialiasing y degradados radiales para el glow) y **ffmpeg** en el PATH. Para detectar el BPM y proponer las marcas de tiempo, usa **librosa** (opcional). El usuario trabaja en Windows 10, así que verifica que todo se instale y corra ahí.
- Dibuja directamente en la resolución de salida, a 30 fps.
- **Video:** H.264 (`libx264`, `-crf 18 -preset veryfast`, `yuv420p`). **Audio:** AAC 192 kbps.
- **Ojo con los fondos oscuros:** los degradados del cielo nocturno pueden mostrar bandas. Si aparecen, agrega un ruido/dither muy sutil al fondo o baja el CRF.
- **Render por escenas:** un `.mp4` por escena, todos con el mismo tamaño, fps y encoder. Únelos con el concat demuxer (`-c copy`) y agrega el audio al final con `-c:v copy`. No guardes un PNG por frame.
- Las transiciones (crossfades) van **dentro** del archivo de cada escena, no entre archivos terminados.
- Escribe cada escena con un nombre temporal que termine en `.mp4` y renómbralo solo cuando ffmpeg termine con código 0.
- Organiza el código para que cada escena se pueda **re-renderizar sola** si el usuario pide cambios.
- Los personajes deben ser funciones o clases reutilizables con parámetros (posición, escala, expresión, saturación, pose), no dibujos sueltos por escena.
- Las posiciones de las estrellas se generan con una **semilla fija**, para que sean siempre las mismas entre renders.

---

## 7. Plan de trabajo (seguir en orden)

1. **Verificar herramientas:** Python, pycairo y ffmpeg (librosa si hace falta). Instala lo que falte.
2. **Audio y tiempos:** lee el audio, obtén su duración y su BPM, y usa la tabla de marcas de tiempo. Si está vacía, propón las marcas y **confírmalas con el usuario**.
3. **Hoja de personajes:** renderiza un PNG con Mochi (triste, neutral, feliz y bailando) y Lumi (neutral, feliz, con el frasco y bailando), sobre el fondo nocturno. **Muéstralo al usuario y espera su aprobación** antes de seguir.
4. **Frames clave:** renderiza a tamaño completo estos stills: la intro con el cielo vacío, el frasco lleno de luz, el frame exacto del estallido de la 1.ª "lágrimas", el cielo lleno de estrellas y el baile en la luna. Revísalos tú y muéstralos al usuario.
5. **Render completo:** renderiza escena por escena, únelas y agrega el audio.
6. **Verificación:** extrae el frame en el timestamp de cada "lágrimas" y comprueba que el estallido coincide. Revisa que el video dure lo mismo que el audio.
7. Entrega el `.mp4` final y una lista corta de lo que se podría ajustar.
