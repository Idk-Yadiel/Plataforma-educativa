import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Las rutas relativas permiten publicar el sitio en un repositorio de GitHub Pages.
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    minify: 'esbuild',
    rollupOptions: {
      input: 'dev.html',
      output: { format: 'iife' }
    }
  }
});
