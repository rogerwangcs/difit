import { rmSync } from 'fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

const apiTarget = process.env.VITE_DIFIT_API_URL || 'http://localhost:4966';

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'remove-site-data-from-client-build',
      closeBundle() {
        rmSync(resolve(__dirname, 'dist/client/site-data'), { recursive: true, force: true });
      },
    },
  ],
  // Relative asset URLs let a reverse proxy mount the app below a path prefix such as /review/15666/.
  base: './',
  root: 'src/client',
  publicDir: '../../public',
  build: {
    outDir: '../../dist/client',
    emptyOutDir: true,
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
      '@/types': resolve(__dirname, 'src/types'),
    },
  },
  optimizeDeps: {
    exclude: ['shiki', 'shiki/wasm'],
  },
  assetsInclude: ['**/*.wasm'],
  css: {
    postcss: './postcss.config.js',
  },
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: apiTarget,
        changeOrigin: true,
      },
    },
  },
});
