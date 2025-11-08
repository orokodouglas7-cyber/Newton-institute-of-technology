import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    // No need for assetsInclude - Vite handles this by default!
  ],
  server: {
    host: true
  }
})