# Videoclip animado: "Borra de mí". Guion 1: La nubecita gris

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
| Archivo de salida | `borra-de-mi_nubecita-gris.mp4` |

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

---

## 3. Estilo visual (obligatorio)

**Tierno y lindo, sobre todo.** Animación 2D plana, como un sticker o un cuento infantil.

### Reglas de diseño

- Todo se dibuja **con código y en vectores** (formas con antialiasing). No uses imágenes externas ni personajes existentes de ninguna marca o franquicia.
- Formas redondas y gorditas, sin esquinas filosas.
- Contorno suave de color **ciruela oscuro `#5B4A5E`** (nunca negro puro), de unos 5 px a 1080p.
- Sombras planas y suaves, un tono más oscuro que el relleno. Sin degradados complejos en los personajes.
- Ojos grandes, negros y ovalados, con **2 brillos blancos** (uno grande arriba a la derecha y uno pequeño abajo a la izquierda).
- Mejillas: óvalos rosados `#FF9EB5` semitransparentes.
- Bocas mínimas: una curvita para sonreír, una "ω" cuando está contento y una curvita invertida cuando está triste.

### Principios de animación

- Nada se mueve de forma lineal (salvo los desplazamientos de fondo constantes). Usa easing **easeInOutCubic** por defecto y **easeOutBack** (con un pequeño rebote al pasarse) para todo lo que aparece.
- **Squash & stretch** en saltos y aterrizajes: antes de saltar se aplasta (alto 0.85, ancho 1.1), en el aire se estira (alto 1.1, ancho 0.92) y al aterrizar vuelve a aplastarse.
- **Respiración** constante de los personajes en reposo: escala vertical 1.00–1.03, con un ciclo de unos 2 s.
- **Parpadeo** aleatorio cada 2.5–4 s (los ojos se cierran unos 4 frames).
- Las orejas, plumas y adornos siguen el movimiento con un pequeño retraso (*follow-through*).

### Color como narrativa

El personaje triste **empieza desaturado (gris)** y recupera su color poco a poco con cada frase. En el primer "lágrimas" el color vuelve de golpe, al 100%. Cada elemento tiene un parámetro de saturación que se interpola en el tiempo. El paisaje sigue la misma lógica.

### Letra en pantalla (si está activada)

- Tipografía redondeada (por ejemplo **Fredoka** o **Nunito**, de Google Fonts, con licencia OFL).
- Blanca con una sombra suave, centrada en el tercio inferior. Cada frase aparece con un fade y un pequeño rebote, y se desvanece al terminar.
- En **"LÁGRIMAS"** (las dos veces) la palabra aparece grande, con un rebote fuerte y destellos.

---

## 4. Personajes

### Copito: el conejito triste

- Conejito chibi: cabeza grande y cuerpo pequeño (proporción cabeza:cuerpo ≈ 1:1).
- Orejas largas que expresan su ánimo: **caídas** cuando está triste y **paradas** cuando está feliz.
- Color final: celeste pastel `#BFE3F5`, interior de las orejas rosado `#F9B9CB`.
- Color inicial: gris desaturado `#B9BCC4`.
- Colita de algodón redonda.

### Pío: el pollito amigo

- Pollito redondito amarillo `#FFE071` con pico naranja `#FFA552`.
- Un mechón de 3 plumitas en la cabeza que rebota con cada movimiento.
- Alitas pequeñas que usa como manos. Siempre sonriente y con mucha energía: se mueve a saltitos.
- **Siempre está a todo color.** Es la fuente de color del video.

### Paleta del escenario

| Elemento | Color |
|---|---|
| Cielo (final) | degradado `#BFE6FF` → `#FFF1F7` |
| Pasto / colina | `#A8E6A1`, sombra `#8FD68A` |
| Nube triste | `#8E939C` |
| Nube feliz (algodón) | `#FFD1E3` |
| Arcoíris pastel | `#FFB3BA` `#FFDFBA` `#FFFFBA` `#BAFFC9` `#BAE1FF` `#D7BAFF` |
| Paraguas de Pío | amarillo `#FFE071` con lunares blancos |

---

## 5. Guion escena por escena

### Escena 0: Intro instrumental

- **Plano:** general, con el paisaje casi en gris.
- Copito camina despacio de izquierda a derecha, con las orejas caídas. Sobre su cabeza flota una **nubecita gris que solo le llueve a él**, y las gotitas caen en loop.
- Se sienta en una piedrita y abraza sus rodillas. Le caen lagrimitas pequeñas.
- Al final de la intro, Pío **se asoma por detrás de la colina** con un rebote (easeOutBack) y ve a Copito.

### Escena 1: "Borra de mí / lo malo"

- Alrededor de Copito flotan **garabatos grises** (espirales y rayones de tristeza).
- Pío llega a saltitos y saca una **goma de borrar gigante rosada**.
- Borra los garabatos con movimientos de vaivén. Cada garabato desaparece dejando migajas de goma que se desvanecen.
- Copito levanta **un poquito una oreja**. Saturación: 0% → 15%.

### Escena 2: "Cuida de mí / despacio"

- Pío abre su **paraguas amarillo con lunares** y se sienta junto a Copito, cubriéndolo de la lluvia.
- Todo en esta escena es **lento y suave**, como dice la letra.
- Copito apoya la cabeza en el hombro de Pío.
- Primer toque de color: **las mejillas de Copito se ponen rosadas**. Saturación: 15% → 35%.

### Escena 3: "Siembra por mí / este llanto"

- Pío pone una **regadera** debajo de la nubecita y las gotas caen dentro. Al entrar, cada gota brilla un instante.
- Pío riega el suelo frente a ellos y aparecen **brotecitos pequeños** que crecen con easeOutBack.
- Copito mira con curiosidad y se inclina hacia los brotes. Saturación: 35% → 50%.

### Escena 4: "Para por fin / ser algo / más que…" (crescendo)

- **Anticipación:** todo se carga de energía antes del estallido.
- La cámara hace un **zoom-in lento** hacia los dos.
- Los brotes tiemblan, la nubecita se infla y **brilla por dentro** y se juntan destellos en el aire.
- Copito y Pío **se toman de las manitos**.
- En "más que", justo antes del estallido, los personajes y la nube se **aplastan** (anticipación de squash) durante unos 6–8 frames.

### Escena 5: "¡LÁGRIMAS!" (1.ª vez, el subidón épico) ⭐

En el frame exacto de "LÁ":

1. **Flash blanco suave** de 3–4 frames.
2. **La nube estalla en arcoíris.**
3. Desde el centro se expande una **onda circular que pinta todo de color**: cielo, colina y personajes. La saturación pasa al 100% en menos de 1 s.
4. **Las flores brotan en cascada** por todo el suelo, desde el centro hacia afuera, con overshoot.
5. Copito recupera todo su color y **sus orejas se paran de golpe** con un rebote.
6. La nube se transforma en **algodón rosado** `#FFD1E3`, baja, los recoge y **los eleva al cielo**.
7. La cámara sube con ellos. Las nubes del fondo pasan hacia abajo para dar la sensación de elevarse, y flotan corazones y destellos.

Mantén la energía alta mientras dure el subidón de la música. Es el momento más espectacular del video.

### Escena 6: Interludio (si existe)

- Flotan sobre un mar de nubes con un **atardecer pastel**.
- Es un plano amplio y en calma. Los dos se miran y se ríen.

### Escena 7: Segunda parte, "ya estoy bien"

Todo pasa encima de la nube rosada. Ahora **Copito es el que actúa**: los papeles se invierten.

| Frase | Acción |
|---|---|
| "Borra de mí / lo malo" | Copito **sopla** la última nubecita gris del horizonte, que se deshace en corazoncitos. |
| "Cuida de mí / despacio" | Copito cubre a **Pío** con el paraguas, ahora para protegerlo del sol. Pío se sonroja. |
| "Siembra por mí / este llanto" | Los dos lanzan semillas desde la nube. Abajo crecen flores que, vistas desde arriba, **forman un corazón**. |
| "Para por fin / ser algo / más que" | Empiezan a mover la cabeza y a marcar el ritmo con los pies. La anticipación es más corta y juguetona que en la primera parte. |

### Escena 8: "¡LÁGRIMAS!" (2.ª vez, el baile) 💃

- Estallido **festivo y ligero**: confeti pastel y destellos, sin flash fuerte.
- **Copito y Pío bailan** sincronizados con el BPM: rebotes en cada tiempo, giros, bracitos arriba y saltos alternados (uno sube cuando el otro baja).
- Las **flores de abajo se balancean** de lado a lado, al ritmo.
- El **sol tiene carita** y se mece al compás.
- Varía los pasos cada 2 compases para que el baile no se vea repetitivo.

### Escena 9: Final

- La música baja y los movimientos se hacen lentos.
- Copito y Pío **se abrazan** y se sientan en el borde de la nube.
- La cámara se aleja despacio.
- Aparece el título **"Borra de mí"** en tipografía redondeada.
- Fundido a rosa pastel.

---

## 6. Especificaciones técnicas

- **Stack recomendado:** Python 3.10+ con **pycairo** (vectores con antialiasing) y **ffmpeg** en el PATH. Para detectar el BPM y proponer las marcas de tiempo, usa **librosa** (opcional). El usuario trabaja en Windows 10, así que verifica que todo se instale y corra ahí.
- Dibuja directamente en la resolución de salida, a 30 fps.
- **Video:** H.264 (`libx264`, `-crf 18 -preset veryfast`, `yuv420p`). **Audio:** AAC 192 kbps.
- **Render por escenas:** un `.mp4` por escena, todos con el mismo tamaño, fps y encoder. Únelos con el concat demuxer (`-c copy`) y agrega el audio al final con `-c:v copy`. No guardes un PNG por frame.
- Las transiciones (crossfades) van **dentro** del archivo de cada escena, no entre archivos terminados.
- Escribe cada escena con un nombre temporal que termine en `.mp4` y renómbralo solo cuando ffmpeg termine con código 0.
- Organiza el código para que cada escena se pueda **re-renderizar sola** si el usuario pide cambios.
- Los personajes deben ser funciones o clases reutilizables con parámetros (posición, escala, expresión, saturación, pose), no dibujos sueltos por escena.

---

## 7. Plan de trabajo (seguir en orden)

1. **Verificar herramientas:** Python, pycairo y ffmpeg (librosa si hace falta). Instala lo que falte.
2. **Audio y tiempos:** lee el audio, obtén su duración y su BPM, y usa la tabla de marcas de tiempo. Si está vacía, propón las marcas y **confírmalas con el usuario**.
3. **Hoja de personajes:** renderiza un PNG con Copito (triste, neutral, feliz y bailando) y Pío (neutral, feliz y bailando). **Muéstralo al usuario y espera su aprobación** antes de seguir.
4. **Frames clave:** renderiza a tamaño completo estos stills: la intro, el frame exacto del estallido de la 1.ª "lágrimas", la elevación y el baile. Revísalos tú y muéstralos al usuario.
5. **Render completo:** renderiza escena por escena, únelas y agrega el audio.
6. **Verificación:** extrae el frame en el timestamp de cada "lágrimas" y comprueba que el estallido coincide. Revisa que el video dure lo mismo que el audio.
7. Entrega el `.mp4` final y una lista corta de lo que se podría ajustar.
