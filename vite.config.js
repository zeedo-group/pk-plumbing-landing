import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  css: {
    // Inline empty PostCSS config — prevents Vite from searching for postcss.config.*
    postcss: {
      plugins: [],
    },
  },
  server: {
    port: 3000,
    strictPort: false,
  },
})
