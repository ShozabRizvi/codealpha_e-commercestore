import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // GitHub Pages serves this repository under /codealpha_e-commercestore/.
  // Local development keeps the usual root path.
  base: process.env.VITE_BASE_PATH || '/',
})
