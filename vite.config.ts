import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const { HALALAN_HOST } = loadEnv(mode, process.cwd(), 'HALALAN_')
  const server = {
    host: HALALAN_HOST || '127.0.0.1',
    port: 5169,
    strictPort: true,
    allowedHosts: ['halalan.bettergov.ph'],
  }

  return {
    plugins: [react()],
    server,
    preview: server,
    // Keep parent workspaces' PostCSS plugins out of this build.
    css: { postcss: { plugins: [] } },
  }
})
