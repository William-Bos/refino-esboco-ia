import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        refinado: resolve(import.meta.dirname, 'index.html'),
        esboco: resolve(import.meta.dirname, 'esboco/index.html'),
        comparar: resolve(import.meta.dirname, 'comparar/index.html'),
        componentes: resolve(import.meta.dirname, 'componentes/index.html'),
      },
    },
  },
});
