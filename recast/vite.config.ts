import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// 3D code (three, R3F, drei) is lazy-loaded via React.lazy, so it lands in its own chunk.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/',
  build: { chunkSizeWarningLimit: 1500 },
});
