// vite.config.js (Tu archivo de React)

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig({
  plugins: [react()],
  
  base: '/', 
  
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
    // Le dice a Vite que busque archivos .jsx
    extensions: ['.mjs', '.js', 'ts', '.jsx', '.tsx', '.json'],
  },
  
  // --- ¡AQUÍ ESTÁ LA SOLUCIÓN! ---
  // Forzamos a Vite (tu frontend) a usar el puerto 3001
  server: {
    port: 3001,
  },
})