// Serves the generated site under /ana-site/, exactly as GitHub Pages does.
import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { extname, join, normalize } from 'node:path'

const root = '.output/public'
const base = '/ana-site/'
const port = Number(process.env.PORT ?? 4173)
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon', '.woff2': 'font/woff2' }

async function resolve(path) {
  const file = join(root, normalize(path))
  const s = await stat(file).catch(() => null)
  if (s?.isDirectory()) return resolve(join(path, 'index.html'))
  if (s) return file
  if (!extname(path)) return resolve(`${path}.html`).catch(() => null)
  return null
}

createServer(async (req, res) => {
  const url = decodeURIComponent(new URL(req.url, 'http://x').pathname)
  const file = url.startsWith(base) ? await resolve(url.slice(base.length - 1)) : null
  if (!file) {
    res.writeHead(404, { 'content-type': 'text/html' }).end(await readFile(join(root, '404.html')).catch(() => 'Not found'))
    return
  }
  res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' }).end(await readFile(file))
}).listen(port, () => console.log(`http://localhost:${port}${base}`))
