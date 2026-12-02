import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// base './' para funcionar no GitHub Pages em qualquer subpasta (utilizador.github.io/associa-website/).
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
});
