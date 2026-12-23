import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { processWhatsAppSend } from './api/send-whatsapp.js'

function whatsappApiDevPlugin() {
  return {
    name: 'whatsapp-api-dev-middleware',
    configureServer(server) {
      server.middlewares.use('/api/send-whatsapp', async (req, res, next) => {
        if (req.method !== 'POST') {
          res.statusCode = 405
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ success: false, error: 'Method Not Allowed' }))
          return
        }

        try {
          const chunks = []
          for await (const chunk of req) {
            chunks.push(chunk)
          }
          const rawBody = Buffer.concat(chunks).toString('utf8')
          const body = rawBody ? JSON.parse(rawBody) : {}
          const env = loadEnv(server.config.mode, process.cwd(), '')
          const result = await processWhatsAppSend(body, { ...process.env, ...env })

          res.statusCode = result.status
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify(result.payload))
        } catch (err) {
          res.statusCode = 500
          res.setHeader('Content-Type', 'application/json')
          res.end(
            JSON.stringify({
              success: false,
              errorCode: 'DEV_MIDDLEWARE_ERROR',
              error: err?.message || 'Unexpected error in local WhatsApp API middleware.',
            })
          )
        }
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), whatsappApiDevPlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react') || id.includes('react-dom') || id.includes('scheduler')) {
              return 'vendor-react'
            }
            if (id.includes('@supabase')) {
              return 'vendor-supabase'
            }
            if (id.includes('lucide-react')) {
              return 'vendor-icons'
            }
            if (id.includes('canvas-confetti')) {
              return 'vendor-confetti'
            }
            return 'vendor-libs'
          }
        },
      },
    },
    chunkSizeWarningLimit: 600,
  },
})
