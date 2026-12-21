import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: ["i18next"],
  },
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3000', // Replace with your API URL
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
    mimeTypes: {
      mimetypes: {
        "text/javascript": ["js"],
      },
    },
  },
});
