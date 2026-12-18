import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    port: 5173,
    proxy: {
      '/products': 'http://localhost:3005',
      '/cart': 'http://localhost:3005',
      '/health': 'http://localhost:3005',
      '/version': 'http://localhost:3005',
    },
  },
});