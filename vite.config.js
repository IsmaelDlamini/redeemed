import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),  tailwindcss()],
  // Ensure plugins using react-helmet-async resolve to a single copy at runtime
  resolve: {
    dedupe: ['react-helmet-async']
  }
})
