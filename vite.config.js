import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { onRequestGet } from './functions/api/music.js'

export default defineConfig({
  plugins: [react(), {
    name: 'local-spotify',
    configureServer(server) {
      const env = loadEnv(server.config.mode, server.config.root, 'SPOTIFY_')
      server.middlewares.use('/api/music', async (_req, res) => {
        const response = await onRequestGet({ env })
        res.writeHead(response.status, Object.fromEntries(response.headers))
        res.end(await response.text())
      })
    },
  }],
})
