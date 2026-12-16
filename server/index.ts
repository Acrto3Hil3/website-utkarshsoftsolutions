/**
 * Portable Node.js + Express server.
 * Runs identically on Hostinger, GoDaddy VPS, AWS EC2, DigitalOcean,
 * Railway, Render, or inside Docker:
 *
 *   npm install && npm run build && npm run start
 *
 * Serves the built SPA from dist/ and exposes POST /api/contact.
 */
import 'dotenv/config' // loads .env from the project root (no-op if absent)
import express, { type Request, type Response, type NextFunction } from 'express'
import path from 'node:path'
import fs from 'node:fs'
import type { ServerResponse } from 'node:http'
import { fileURLToPath } from 'node:url'
import { handleContact } from './core/contact'
import { handleChat, sseFrames } from './core/chat'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()

app.use(express.json({ limit: '100kb' }))
app.disable('x-powered-by')

/* Behind a reverse proxy (the nginx.conf in this repo, or any PaaS router),
   every request arrives from the proxy's address, so `req.ip` is the proxy and
   the chat rate limit would apply to the whole site at once rather than per
   visitor. Set TRUST_PROXY to the number of proxies in front of this server
   (1 for the nginx.conf here) and Express reads the client address from
   X-Forwarded-For instead. Left unset when the server is exposed directly:
   X-Forwarded-For is client-controlled, so trusting it without a proxy in
   front lets a caller spoof an address and walk past the limit. */
const trustProxy = process.env.TRUST_PROXY
if (trustProxy) app.set('trust proxy', Number(trustProxy) || trustProxy)

// --- API -------------------------------------------------------------
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'utkarsh-soft-solutions', uptime: process.uptime() })
})

app.post('/api/contact', async (req, res) => {
  try {
    const result = await handleContact(req.body)
    res.status(result.status).json(result.body)
  } catch (err) {
    console.error('Unhandled /api/contact error:', err)
    res.status(500).json({ error: 'Internal server error' })
  }
})

/**
 * Chat assistant. Streams the answer as server-sent events so the first words
 * appear while the rest is still being written.
 */
app.post('/api/chat', async (req, res) => {
  const ip = (req.ip ?? req.socket.remoteAddress ?? 'unknown') as string
  const abort = new AbortController()
  res.on('close', () => abort.abort())

  const result = handleChat(req.body, ip, abort.signal)
  if ('error' in result) {
    res.status(result.status).json({ error: result.error })
    return
  }

  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache, no-transform',
    Connection: 'keep-alive',
    // Nginx buffers proxied responses by default, which would hold the whole
    // answer back until it finished. See nginx.conf.
    'X-Accel-Buffering': 'no',
  })
  for await (const frame of sseFrames(result.stream)) {
    if (res.writableEnded) break
    res.write(frame)
  }
  res.end()
})

// --- Static SPA (production) ------------------------------------------
const distDir = path.resolve(__dirname, '..', 'dist')
if (fs.existsSync(distDir)) {
  app.use(
    express.static(distDir, {
      setHeaders(res: ServerResponse, filePath: string) {
        // Hashed assets are immutable; index.html must always revalidate.
        if (/\/assets\//.test(filePath)) {
          res.setHeader('Cache-Control', 'public, max-age=31536000, immutable')
        } else if (filePath.endsWith('index.html')) {
          res.setHeader('Cache-Control', 'no-cache')
        }
      },
    }),
  )
  // SPA fallback for client-side routes (Express 5: named splat).
  app.get('/*splat', (req: Request, res: Response, next: NextFunction) => {
    if (req.path.startsWith('/api/')) return next()
    res.sendFile(path.join(distDir, 'index.html'))
  })
}

const port = Number(process.env.PORT ?? 3000)
app.listen(port, () => {
  console.log(`Utkarsh Soft Solutions server listening on http://localhost:${port}`)
  console.log(`  email:   ${process.env.RESEND_API_KEY ? 'Resend configured' : 'NOT configured (set RESEND_API_KEY)'}`)
  console.log(
    `  AI:      ${process.env.ANTHROPIC_API_KEY ? 'Anthropic' : process.env.OPENAI_API_KEY ? 'OpenAI' : 'disabled (rule-based classification)'}`,
  )
  console.log(
    `  chat:    ${
      String(process.env.ENABLE_CHAT_ASSISTANT ?? 'true').toLowerCase() === 'false'
        ? 'switched off (ENABLE_CHAT_ASSISTANT=false)'
        : process.env.ANTHROPIC_API_KEY
          ? `Claude, ${process.env.ANTHROPIC_CHAT_MODEL ?? 'claude-haiku-4-5'}`
          : 'NOT configured (set ANTHROPIC_API_KEY)'
    }`,
  )
})
