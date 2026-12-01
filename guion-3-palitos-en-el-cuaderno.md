# Videoclip animado: "Borra de mí". Guion 3: Palitos en el cuaderno

## 1. Configuración

- 1920×1080, 30 fps, duración de la canción: 152.86 s (`src/comun/tiempos.ts`).
- Sin letra en pantalla. Audio: `public/audio/borrademi.mp3`.
- Stack: Remotion (React + SVG), igual que los guiones 1 y 2.

### Marcas de tiempo de la canción (confirmadas)

| Momento | 1.ª parte | 2.ª parte |
|---|---|---|
| Intro instrumental | 0:00.0 | (no hay) |
| "Borra de mí / lo malo" | 0:04.4 / 0:10.0 | 1:16.4 / 1:22.1 |
| "Cuida de mí / despacio" | 0:16.4 / 0:21.9 | 1:28.4 / 1:34.2 |
| "Siembra por mí / este llanto" | 0:28.0 / 0:33.7 | 1:39.3 / 1:45.9 |
| "Para por fin / ser algo / más que" | 0:40.4 / 0:46.0 / 0:49.1 | 1:52.4 / 1:58.2 / 2:01.4 (la banda se corta 2:01.6–2:04.4) |
| **"LÁGRIMAS"** | **0:52.35** (subidón) | **2:04.40** (baile) |
| Interludio instrumental | 0:59.15 → 1:16.4 | (no hay) |
| Final | (no hay) | 2:26.0 → 2:32.86 |

Tempo: 160 BPM. El baile marca medio tiempo (0.75 s por paso).

---

## 2. Sentido emocional

Igual que en los otros guiones: estar muy triste y que llegue un amigo que se lleva parte de tu tristeza y te hace sentir elevado. En el primer **"LÁGRIMAS"** hay un subidón épico, y en el segundo, un baile ligero y festivo. El estallido cae en el frame exacto del golpe de la banda en la "Á".

### Idea central de este guion

Todo pasa **en una hoja de cuaderno**. La tristeza son **garabatos de lápiz** (un nudo enredado sobre la cabeza del personaje). El amigo llega con una **goma de borrar** y, literalmente, *borra de él lo malo*. Las lágrimas que caen al papel **corren la tinta**: en el subidón esas manchas se convierten en todo un mundo dibujado a toda velocidad (flores, pájaros, sol, escaleras hacia arriba), y los dos palitos se despegan de la línea del suelo y vuelan por la hoja.

---

## 3. Estilo visual (obligatorio)

**Solo dibujitos de palitos sobre papel blanco, como si cada frame se hubiera dibujado a mano y fotografiado** (animación tradicional en papel, *pencil test*).

### El papel y la "foto"

- Fondo **blanco papel** `#F7F5EF`, con fibras y grano finos. Nada de cielos de color.
- **Cada dibujo se fotografía por separado**: con cada nuevo dibujo, la hoja se mueve un poquito (±3 px y ±0.3°) porque no queda registrada exactamente igual.
- **Luz de lámpara**: viñeta suave en las esquinas y un degradado de luz cálida que cambia apenas de una foto a otra (parpadeo de exposición de ±2 %).
- **Fantasmas de lo borrado**: donde se borró algo, queda un rastro gris muy tenue (opacidad 0.06–0.1) y algo de "polvo de goma".
- Opcional: la sombra de un borde de hoja o un clip en una esquina, sin texto ni logotipos.

### Los trazos

- Línea de **grafito/tinta casi negra** `#2B2B2B`, de 4–6 px a 1080p, con grosor irregular y el extremo afinado.
- El trazo **hierve**: cada dibujo nuevo es un poco distinto (turbulencia del filtro `hervir`).
- **Animación en 2s** (12 dibujos por segundo). En las partes tristes, **en 3s** (8 dibujos por segundo), más torpe y lenta. En el subidón y el baile, de nuevo en 2s.
- Sin rellenos de color en los personajes: solo líneas. Se permiten trazos de sombreado a rayitas.

### El color como narrativa

Todo empieza **en lápiz gris** y el único color aparece de a poco, **como lápices de colores** (con textura rayada, sin rellenos planos):
- Las lágrimas son de **lápiz azul** `#3B6FD8`.
- Cada vez que el amigo borra un garabato, en su lugar aparece un **brotecito** de color.
- En el primer "LÁGRIMAS" estalla todo el color de la caja de lápices: amarillo `#F2C230`, rojo `#E2483D`, verde `#4BA35A`, azul `#3B6FD8` y rosa `#EE7FB0`.
- En el final, la hoja queda llena de dibujos de colores.

### Principios de animación

- easeInOutCubic por defecto y easeOutBack para lo que aparece.
- *Squash & stretch* exagerado en los palitos: la cabeza se aplasta y el cuerpo se dobla como un fideo.
- **Líneas de acción**: rayitas de movimiento, "!" y gotitas de sudor dibujadas.
- *Smear frames*: en los movimientos rápidos, un dibujo con la figura estirada o con brazos múltiples.
- Respiración (el cuerpo sube y baja 2–3 px) y parpadeo (los ojos-punto pasan a rayita durante 1 dibujo).

---

## 4. Personajes

### Palo: el palito triste

- Cabeza: un **círculo hecho a mano** (no cierra del todo; queda un pequeño solapamiento). Ojos: dos puntos. Boca: una curvita.
- Cuerpo: una línea. Brazos y piernas: líneas con un pequeño quiebre en el codo y la rodilla. Manos y pies: sin dedos (o una "v" mínima).
- Rasgo: **tres pelitos parados** en la coronilla, que se caen cuando está triste y se paran cuando está contento.
- Triste: cabeza gacha, hombros caídos, cejas en "/ \" y, sobre la cabeza, **un nudo de garabatos** que gira despacio.

### Rayita: la amiga

- Igual de simple, pero con una **colita de pelo** (un rulo) y **falda en triángulo**.
- Lleva **una goma de borrar** gigante (un rectángulo con esquinas gastadas, rayado en rosa `#EE7FB0`: es el primer color que aparece).
- Siempre en movimiento: llega saltando y es la que dibuja cosas para animarlo (con un lápiz que saca de la espalda).

### Escenario

- La única línea del **suelo**, dibujada a mano de lado a lado. Un **arbolito de palito** (un tronco y una nube de rulos) y un **sol** de rayitas en la esquina, que empieza tapado por los garabatos.

---

## 5. Guion escena por escena

### Escena 0: Intro instrumental (0:00 → 0:04.4)

- Hoja en blanco. Una mano no se ve: la línea del suelo **se dibuja sola** de izquierda a derecha (como si avanzara un lápiz), luego el arbolito.
- Aparece Palo sentado al borde de la línea, con la cabeza gacha. Sobre él, el **nudo de garabatos** se dibuja trazo a trazo.
- En la esquina, el sol está tachado con rayas.
- Animación en 3s. La "foto" tiembla y la luz parpadea.

### Escena 1: "Borra de mí / lo malo" (0:04.4 → 0:16.4)

- Rayita entra saltando desde la derecha (en 2s y con contraste: ella se mueve más fluido que él).
- Ve el nudo, pone cara de "!" y saca la goma.
- En "lo malo" (0:10.0) **frota la goma sobre el nudo**: el nudo pierde trazos (quedan los fantasmas grises y polvo de goma), y Palo levanta la mirada por primera vez.

### Escena 2: "Cuida de mí / despacio" (0:16.4 → 0:28.0)

- Rayita se sienta a su lado. Le dibuja **una bufanda** a rayitas (con lápiz rojo).
- En "despacio" le apoya la mano en el hombro. Palo llora: **dos lágrimas de lápiz azul** caen y al tocar el papel se **corren como tinta mojada** (manchita azul que se expande en 6–8 dibujos).

### Escena 3: "Siembra por mí / este llanto" (0:28.0 → 0:40.4)

- Rayita dibuja **semillitas** (puntitos) en la línea del suelo, justo donde cayeron las lágrimas.
- En "este llanto" las manchas azules **brotan**: tallos verdes de lápiz con un capullo cerrado.
- Uno de los pelitos de Palo se levanta. Sonríe a medias.

### Escena 4: "Para por fin / ser algo / más que…" (crescendo) (0:40.4 → 0:52.35)

- Rayita sube de un salto a un capullo y empieza a dibujar en el aire **una escalera de palitos** hacia arriba.
- Cada vez más rápido (pasa de 3s a 2s). La hoja tiembla más en cada foto y el nudo que quedaba se deshilacha.
- "Más que…" (0:49.1 → 0:52.35): Palo se pone de pie y toma la mano de Rayita. Todo **se congela** un instante: un dibujo sostenido durante 6 frames con la luz más baja (anticipación). La cámara se acerca un poco.

### Escena 5: "¡LÁGRIMAS!" (1.ª vez, subidón épico) ⭐ (0:52.35 → 0:59.15)

- **En el frame exacto del "LÁ"**:
  - Las lágrimas de Palo **salpican hacia arriba** y estallan en todos los colores de la caja: rayas radiales de lápiz que llenan la hoja en 3 dibujos.
  - **Los capullos se abren** de golpe en flores enormes. El sol se destacha y aparece **amarillo** con caras de rayitas. Pájaros de "v" salen volando.
  - Palo y Rayita **se despegan de la línea del suelo** y vuelan hacia arriba (trazos de velocidad, *smear frames*).
  - La hoja da un salto: zoom de 1.0 a 1.15 y un *shake* de 6 frames.
- Lo que queda de los garabatos se convierte en **espirales de colores** que los acompañan.

### Escena 6: Interludio (0:59.15 → 1:16.4)

- Vuelan por la hoja (que se desplaza como un *travelling*: se ven el borde del cuaderno y su espiral de anillos).
- Rayita va dibujando cosas en el aire para que Palo las use: una **nube** para sentarse, un **columpio** colgado de la nube y un **corazón** que se infla como un globo.
- Al final aterrizan suavemente sobre la nube dibujada. Animación en 2s, relajada.

### Escena 7: Segunda parte, "ya estoy bien" (1:16.4 → 2:01.4)

- **Ahora es Palo el que tiene el lápiz.** Las frases se repiten, pero los papeles se invierten:
  - "Borra de mí / lo malo" (1:16.4): cae un garabatito pequeño sobre Rayita y **Palo se lo borra** a ella. Ríen.
  - "Cuida de mí / despacio" (1:28.4): Palo le dibuja a Rayita una **flor para el pelo**. Ella se sonroja (dos rayitas rosas en las mejillas).
  - "Siembra por mí / este llanto" (1:39.3): siembran juntos y crece un **jardín de colores** que tapa el suelo.
  - "Para por fin / ser algo / más que" (1:52.4 → 2:01.4): se toman de las manos. En 2:01.6 la banda se corta: **la imagen se queda congelada en una sola foto** (sin hervir, sin moverse) hasta el "LÁ", con un leve zoom de 1.0 a 1.06.

### Escena 8: "¡LÁGRIMAS!" (2.ª vez, el baile) 💃 (2:04.4 → 2:26.0)

- En el "LÁ" vuelve el movimiento con un **confeti de rayitas** de colores.
- **Baile de palitos** a medio tiempo (un paso cada 0.75 s), en secciones de 6 s:
  1. Saltitos alternados (cuando uno sube, el otro baja).
  2. Brazos en ola y piernas cruzadas.
  3. Giro: el dibujo se voltea de perfil (los palitos se ven como una sola línea en el centro del giro).
  4. Pasito lateral y brazos arriba.
- En cada golpe de compás (cada 3 s), **las flores del jardín también bailan** y el sol aplaude.
- Las voces sueltas de 2:10, 2:11, 2:16 y 2:22: en cada una, un **pájaro dibujado** cruza la hoja.

### Escena 9: Final (2:26.0 → 2:32.86)

- La cámara se aleja: se ve la **hoja entera del cuaderno**, llena de dibujos de colores, sobre una mesa (fondo gris cálido difuminado).
- Palo y Rayita, sentados en la nube, saludan hacia la cámara.
- Al final, una **mano dibujada** (también de palito, solo el contorno) baja el lápiz y cierra la tapa del cuaderno. Fundido a blanco papel con el título **"Borra de mí"** escrito a mano.

---

## 6. Especificaciones técnicas

- Carpeta: `src/guion3-palitos/`. Composición de prueba: `Guion3-Lagrimas` (escena 5). La completa será `Guion3-Completo`.
- El efecto de "foto por dibujo" se implementa en un `<Hoja>`: calcula `dibujo = escalonar(frame, n)` y de ahí, con `azar(dibujo)`, saca el desplazamiento, la rotación y la exposición.
- Trazos con `abierta()` de `src/comun/rudo.tsx` más el filtro `hervir`. Los lápices de colores se hacen con un `<pattern>` de rayitas diagonales.
- Los trazos que "se dibujan solos" usan `strokeDasharray`/`strokeDashoffset`.
- Lo borrado: el mismo trazo con opacidad 0.08 más partículas de polvo de goma (`azar`).

## 7. Plan de trabajo

1. Prueba de estilo: stills de la escena 5 (hoja, papel, palitos, foto que tiembla). Validar con el usuario.
2. Escena 5 completa y sincronizada con la canción.
3. El resto de las escenas, revisando las hojas de contacto.
4. Render final.
