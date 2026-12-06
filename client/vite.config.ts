import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Development: /api is proxied to the Express server, matching the production rewrite.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 4200,
    proxy: {
      '/api': { target: 'http://localhost:5000', changeOrigin: true },
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
