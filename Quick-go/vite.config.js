import process from 'node:process'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, loadEnv } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  define: {
    'import.meta.env.VITE_FIREBASE_API_KEY': JSON.stringify(loadEnv(mode, process.cwd(), '').apiKey || ''),
  },
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react(), tailwindcss()],
  server: {
    allowedHosts: ['sb-3siydgl6hse1.vercel.run'],
  },
}))
