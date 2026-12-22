import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  base: '/bardcast/',
  plugins: [react()],
  optimizeDeps: {
    entries: ['index.html'],
  },
});