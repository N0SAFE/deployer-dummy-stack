import { createServer } from 'node:http'
const port = Number(process.env.PORT ?? 3000)
const apiUrl = process.env.API_URL ?? ''
createServer(async (req, res) => {
  if (req.url === '/health') { res.writeHead(200, {'content-type':'application/json'}); res.end(JSON.stringify({status:'ok'})); return }
  let upstream = null
  try { if (apiUrl) upstream = await (await fetch(`${apiUrl}/health`)).json() } catch (e) { upstream = { error: String(e) } }
  res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' })
  res.end(`<!doctype html><meta charset="utf-8"><title>dummy-stack-web</title><body style="font:14px system-ui;background:#0b0b0c;color:#eee;margin:2rem">
<h1>dummy-stack-web</h1><p>API_URL=<code>${apiUrl || '(unset)'}</code></p><p>API health: <code>${JSON.stringify(upstream)}</code></p></body>`)
}).listen(port, '0.0.0.0', () => console.log(`dummy-stack-web on ${port}`))
