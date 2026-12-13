import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// previous: export default defineConfig({ plugins: [react()], server: { host: '0.0.0.0', port: 5173 } });
// #new start - dev proxy so /api/* reaches Django on 127.0.0.1:8000 (no hard-coded API host in builds)
const API_TARGET = process.env.VITE_PROXY_TARGET || 'http://127.0.0.1:8000';

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    proxy: {
      '/api': {
        target: API_TARGET,
        changeOrigin: true,
      },
    },
  },
  build: {
    // GSAP is dynamically imported into its own chunk; keep the main bundle lean.
    chunkSizeWarningLimit: 700,
  },
});
// #new end
