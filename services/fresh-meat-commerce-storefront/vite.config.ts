import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('/node_modules/three/')) return 'three-vendor';
        },
      },
    },
  },
  server: {
    host: true,
    allowedHosts: true,
    strictPort: false,
    proxy: {
      '/api': 'http://localhost:7071',
    },
  },
});
