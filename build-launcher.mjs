import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const buildDir = 'dist';
const assetsDir = join(buildDir, 'assets');
const scripts = readdirSync(assetsDir).filter(file => file.endsWith('.js'));
if (scripts.length !== 1) {
  throw new Error(`Se esperaba un paquete JavaScript; se encontraron ${scripts.length}.`);
}

let builtHtml = readFileSync(join(buildDir, 'dev.html'), 'utf8');
const faviconMatch = builtHtml.match(/<link rel="icon"[^>]+href="([^"]+)"[^>]*>/i);
if (!faviconMatch) {
  throw new Error('No se encontró el favicon de MAYAJE en dev.html.');
}
const faviconFile = join(buildDir, faviconMatch[1].replace(/^\.\//, ''));
const faviconData = readFileSync(faviconFile).toString('base64');
builtHtml = builtHtml.replace(
  faviconMatch[1],
  `data:image/png;base64,${faviconData}`
);
const logoFile = readdirSync(assetsDir).find(file => /^emblema-mayaje-interactivo-.*\.webp$/i.test(file));
if (!logoFile) {
  throw new Error('No se encontró el emblema WebP optimizado.');
}
const logoData = readFileSync(join(assetsDir, logoFile)).toString('base64');
const logoDataUrl = `data:image/webp;base64,${logoData}`;
const js = readFileSync(join(assetsDir, scripts[0]), 'utf8')
  .replace(/<\/script/gi, '<\\/script');
const standaloneJs = js.replaceAll(logoFile, logoDataUrl);
const sourceGuide = `<!--
  ELEMENTO — TABLA PERIÓDICA INTERACTIVA

  Este archivo contiene la versión autónoma de la página: puedes abrirlo
  directamente en un navegador o revisar su código aquí en Visual Studio Code.

  Para editar la plataforma, consulta estos archivos originales:
  - src/App.jsx y src/components/: pantallas y modelo atómico
  - src/styles/global.css: colores, diseño y adaptación a pantallas
  - src/data/: elementos químicos y textos educativos

  El JavaScript compilado aparece al final del archivo. Para regenerarlo
  después de editar el proyecto, ejecuta: npm run build
-->
`;
const standaloneHtml = (sourceGuide + builtHtml)
  .replace(/<script[^>]+\.js[^>]*><\/script>/g, '')
  .replace('</body>', `
    <!-- Código JavaScript de la aplicación, compilado para abrirse sin servidor. -->
    <script>
${standaloneJs}
    </script>
  </body>`);
const cleanStandaloneHtml = standaloneHtml
  .replace(/\r\n?/g, '\n')
  .replace(/[ \t]+$/gm, '')
  .trimEnd() + '\n';

if (cleanStandaloneHtml.includes('src="/src/main.jsx"') || cleanStandaloneHtml.includes('/assets/') || cleanStandaloneHtml.includes('emblema-mayaje-interactivo-')) {
  throw new Error('El index.html autónomo no debe depender de rutas del servidor.');
}
writeFileSync('index.html', cleanStandaloneHtml, 'utf8');
writeFileSync(join('dist', 'index.html'), builtHtml, 'utf8');
console.log('index.html autónomo y dist/index.html optimizado para GitHub Pages creados.');
