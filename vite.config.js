import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// QUIMIA: aplicación estática (sin servidor). Se compila con "npm run build" a la carpeta "dist".
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'src'),
    },
  },
  build: {
    outDir: 'dist',
    chunkSizeWarningLimit: 1200,
  },
})
