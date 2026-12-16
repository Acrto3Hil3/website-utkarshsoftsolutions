/**
 * Vercel adapter — thin wrapper around the portable core in server/core.
 * Only used when deploying to Vercel; every other host runs server/index.ts.
 */
import { handleChat, sseFrames } from '../server/core/chat'

export default async function handler(req: Request): Promise<Response> {
  if (req.method !== 'POST') {
    return Response.json({ error: 'Method not allowed' }, { status: 405 })
  }
  let body: unknown
  try {
    body = await req.json()
  } catch {
    return Response.json({ error: 'Invalid JSON body' }, { status: 400 })
  }

  /* x-real-ip is set by the platform router and is not client-controllable;
     the x-forwarded-for fallback is for hosts that only send that header. */
  const ip =
    req.headers.get('x-real-ip') ??
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    'unknown'
  const result = handleChat(body, ip, req.signal)
  if ('error' in result) {
    return Response.json({ error: result.error }, { status: result.status })
  }

  const encoder = new TextEncoder()
  const frames = sseFrames(result.stream)[Symbol.asyncIterator]()
  const stream = new ReadableStream<Uint8Array>({
    async pull(controller) {
      const { value, done } = await frames.next()
      if (done) {
        controller.close()
        return
      }
      controller.enqueue(encoder.encode(value))
    },
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
    },
  })
}
