import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Configuración compatible con React 17 (usa JSX clásico)
export default defineConfig({
  plugins: [
    react({
      jsxRuntime: 'classic',
    }),
  ],
})
