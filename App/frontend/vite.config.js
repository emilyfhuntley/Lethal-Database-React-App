import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import dotenv from 'dotenv'

dotenv.config()

export default defineConfig({
  plugins: [react()],
  esbuild: {
    loader: "jsx"
  },
  server: {
    port: parseInt(process.env.VITE_PORT, 10) || 5173
  },
  build: {
    outDir: 'dist',
    sourcemap: true
  }
})