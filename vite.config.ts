import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react()
  ],
  server: {
    allowedHosts: true,
    hmr: false,
  },
  define: {
    // Эта строка предотвращает ошибку "process is not defined" (Белый экран)
    'process.env': {}
  }
});