import { defineConfig } from 'vite';

export default defineConfig({
  // Настройки сборки для деплоя (чтобы пути к файлам работали корректно на хостингах типа Vercel/Netlify)
  base: './',
  server: {
    port: 3000,
    open: true
  },
  build: {
    outDir: 'dist',
    sourcemap: true
  }
});