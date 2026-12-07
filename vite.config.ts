import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const openmaicTarget = process.env.VITE_OPENMAIC_PROXY_TARGET || 'http://127.0.0.1:3200';

const openmaicProxy = {
  '/openmaic-api': {
    target: openmaicTarget,
    changeOrigin: true,
    rewrite: (path: string) => path.replace(/^\/openmaic-api/, '/api'),
  },
};

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: openmaicProxy,
  },
  preview: {
    proxy: openmaicProxy,
  },
});
