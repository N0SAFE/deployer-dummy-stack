import { createServer } from 'node:http'
const port = Number(process.env.PORT ?? 4000)
createServer((req, res) => {
  if (req.url === '/health') { res.writeHead(200, {'content-type':'application/json'}); res.end(JSON.stringify({status:'ok'})); return }
  res.writeHead(200, { 'content-type': 'application/json' })
  res.end(JSON.stringify({ service: process.env.SERVICE_NAME ?? 'dummy-api', at: new Date().toISOString(), db: process.env.DB_HOST ?? null }))
}).listen(port, '0.0.0.0', () => console.log(`dummy-api on ${port}`))
