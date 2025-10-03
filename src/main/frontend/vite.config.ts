import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  server: {
    port: 5173,
    open: true,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
    },
    // Vite handles SPA fallback internally when using history API; this line documents intent
    // @ts-expect-error - document SPA fallback
    historyApiFallback: true,
  },
  build: {
    outDir: '../resources/static',
    emptyOutDir: true,
  },
  base: '/',
}))
