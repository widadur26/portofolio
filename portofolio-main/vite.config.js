import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  base: process.env.VERCEL ? "/" : "/portofolio/",
  plugins: [
    react(),
    tailwindcss(),
    // Windows sering mengunci file (preview gambar, antivirus, save dari
    // aplikasi lain) → chokidar melempar error EBUSY tanpa listener dan
    // langsung menjatuhkan seluruh dev server. Pasang listener supaya HMR
    // tetap hidup; hanya file yang terkunci itu yang tidak dipantau.
    {
      name: 'guard-watcher-errors',
      configureServer(server) {
        server.watcher?.on?.('error', () => {})
      },
    },
  ],
})
