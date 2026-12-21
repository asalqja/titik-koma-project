import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  server: {
    port: 5174,
    strictPort: true,
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        kopiSenja: resolve(__dirname, 'demos/kopi-senja/index.html'),
        notaKilat: resolve(__dirname, 'demos/notakilat/index.html'),
        kartuUcapan: resolve(__dirname, 'demos/kartu-ucapan/index.html'),
      },
    },
  },
});
