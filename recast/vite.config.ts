import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

// 3D code (three, R3F, drei) is lazy-loaded via React.lazy, so it lands in its own chunk.
// SINGLE=1 builds the whole site into one self-contained index.html (for simple uploads).
const single = process.env.SINGLE === '1';
export default defineConfig({
  plugins: [react(), tailwindcss(), ...(single ? [viteSingleFile()] : [])],
  base: '/',
  build: { chunkSizeWarningLimit: single ? 10000 : 1500 },
});
