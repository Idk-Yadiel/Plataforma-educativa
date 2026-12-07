# Elemento — tabla periódica interactiva

Plataforma educativa en español para explorar los 118 elementos y sus átomos.

La portada usa el emblema del Centro Educativo MAYAJE como una pieza 3D que se puede girar al arrastrarla; al pulsarla sin arrastrar, se abre una reseña del colegio basada en el documento histórico incluido en `src/assets`. El átomo de neón de la sección educativa también se puede girar con el mouse, la pantalla táctil o las flechas del teclado.

## Abrir y editar

- Abre `index.html` para ver la versión autónoma en tu navegador.
- Abre esta carpeta en Visual Studio Code para revisar el código fuente.
- Los componentes están en `src/components`, los datos en `src/data` y los estilos en `src/styles`.
- Para trabajar en modo desarrollo: ejecuta `npm ci` y luego `npm run dev`.
- Para actualizar la versión autónoma y preparar la publicación: ejecuta `npm run build`.

## Publicar en GitHub Pages

1. Crea en GitHub un repositorio **público** y sube los archivos de este proyecto a la rama `main`.
2. En el repositorio abre **Settings → Pages** y elige **GitHub Actions** como fuente de publicación.
3. GitHub compilará y publicará la página automáticamente al subir cambios a `main`. El enlace aparecerá en **Settings → Pages** y en la ejecución de la acción.

El flujo de publicación está guardado en `.github/workflows/deploy.yml`. Solo publica el contenido generado dentro de `dist/`.

Antes de hacer público el repositorio, revisa que no hayas añadido información privada, contraseñas ni claves de acceso.
