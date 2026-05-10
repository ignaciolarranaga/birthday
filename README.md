# Mis 15 — Julieta Guillenea

Sitio web estático para la invitación a los 15 de Julieta Guillenea.

Está pensado para compartir por WhatsApp, funcionar gratis en GitHub Pages y editarse sin backend, sin base de datos y sin build step.

URL pública esperada: `https://ignaciolarranaga.github.io/birthday/`

## Estructura

```text
/
index.html
README.md
.nojekyll
assets/
  css/styles.css
  js/main.js
  img/README.md
  audio/README.md
  video/README.md
```

## Probar localmente

Abrí `index.html` directamente en el navegador. No hace falta instalar dependencias ni correr servidor.

## Editar textos

La mayor parte del contenido está en `index.html`.

Buscá los textos entre corchetes, por ejemplo `[completar hora]`, `[completar]` o `TU_FORM_ID`, y reemplazalos por datos reales.

## Cambiar fecha y hora

La fecha principal del sitio es la fiesta:

- Sábado 12 de setiembre de 2026
- Le Soleil
- 18 de Julio 918, Montevideo

La cuenta regresiva y el calendario están en `assets/js/main.js`.

Editá:

```js
partyDateTime: "2026-09-12T21:00:00-03:00"
```

`21:00` es un placeholder hasta confirmar la hora real.

## Cambiar fotos

Guardá las fotos en `assets/img`.

El proyecto ya incluye imágenes editoriales de ejemplo para que la página publicada no quede vacía. No son fotos reales de Julieta; son placas visuales reemplazables.

Archivos recomendados:

- `julieta-hero.jpg`
- `og-julieta-15.jpg`
- `julieta-01.jpg`
- `julieta-02.jpg`

Después editá `index.html` para reemplazar los bloques `photo-placeholder` por etiquetas `<img>`.

Ejemplo:

```html
<img src="assets/img/julieta-hero.jpg" alt="Julieta Guillenea sonriendo">
```

## Imagen para WhatsApp

La imagen Open Graph está configurada como:

```html
assets/img/og-julieta-15.jpg
```

Antes de compartir la web, agregá una imagen real con ese nombre. Tamaño sugerido: 1200 x 630 px.

## Cambiar colores

Los colores están en `assets/css/styles.css`, dentro de `:root`.

El estilo activo es “Lila editorial elegante”. En el mismo archivo hay notas para adaptar a:

- Romántico clásico
- Minimalista formal

## Configurar Google Forms

Creá un Google Form privado para RSVP con estos campos sugeridos:

- Nombre y apellido
- ¿Vas a asistir?
- Cantidad de personas confirmadas
- Teléfono opcional
- Restricciones alimentarias opcionales
- Mensaje para Julieta opcional

En `index.html`, reemplazá `TU_FORM_ID` en:

```html
https://docs.google.com/forms/d/e/TU_FORM_ID/viewform
```

No publiques la planilla de respuestas ni la lista de invitados.

## Configurar WhatsApp

En `assets/js/main.js`, reemplazá:

```js
whatsappNumber: "598XXXXXXXX"
```

Usá el formato internacional sin `+`, espacios ni guiones.

Ejemplo:

```js
whatsappNumber: "59899123456"
```

## Configurar email

En `assets/js/main.js`, reemplazá:

```js
contactEmail: "familia@example.com"
```

## Configurar mapa

El mapa usa Google Maps sin API key:

```html
https://www.google.com/maps?q=18%20de%20Julio%20918%2C%20Montevideo%2C%20Uruguay&output=embed
```

El botón externo se configura en `assets/js/main.js`:

```js
googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=18%20de%20Julio%20918%2C%20Montevideo%2C%20Uruguay"
```

También hay una alternativa comentada con OpenStreetMap en la sección `Mapa` de `index.html`.

## Configurar calendario

El sitio genera:

- link a Google Calendar
- descarga `.ics`

Ambos usan `eventConfig.partyDateTime` en `assets/js/main.js`.

Por defecto se asume una duración de 5 horas. Si querés cambiarla, editá las funciones `buildGoogleCalendarUrl()` y `buildIcsDataUrl()`.

## Configurar playlist o audio

En `index.html`, sección `Música / Playlist`, podés:

- cambiar el link de Spotify
- pegar un embed de Spotify
- activar el ejemplo de audio local con `<audio controls>`

Los archivos locales van en `assets/audio`.

El archivo `assets/audio/playlist-preview.mp3` es un audio sintético de ejemplo y se puede reemplazar.

## Configurar video

En `index.html`, sección `Video`, reemplazá el placeholder por:

- video local desde `assets/video`
- embed de YouTube
- embed de Vimeo

Si el video contiene un mensaje importante, agregá subtítulos o transcripción.

El archivo `assets/video/julieta-video.mp4` es un video editorial de ejemplo y se puede reemplazar.

## Privacidad

El sitio no muestra:

- lista de invitados
- teléfonos
- emails privados
- respuestas del RSVP
- datos personales de asistentes

Los datos del formulario deben usarse solo para organizar los 15 de Julieta.

## Publicar en GitHub Pages

1. Creá un repositorio en GitHub.
2. Subí todos los archivos del proyecto.
3. Entrá a `Settings`.
4. Entrá a `Pages`.
5. En `Source`, elegí la branch `main`.
6. Elegí la carpeta `/root`.
7. Guardá.
8. Abrí la URL generada por GitHub Pages.

## Para qué sirve `.nojekyll`

GitHub Pages usa Jekyll por defecto en algunos casos. El archivo `.nojekyll` evita ese procesamiento y sirve los archivos HTML, CSS y JS tal como están.
