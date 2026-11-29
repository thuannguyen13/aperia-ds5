// Storybook for the behavior tests and the accessibility scan: playwright.config.ts runs this when nothing answers on
// the port (6008, or STORYBOOK_PORT). It builds a static test build into node_modules/.cache/storybook-test-<port> and
// serves it until Playwright stops it.
//
// A static build rather than the dev server: the build takes about 11 seconds, and then every story loads in under a
// tenth of a second, while the dev server compiles each story on its first visit and can reload the page when it finds
// a dependency to optimize, which fails whatever test that page was running.
import { spawnSync } from "node:child_process"
import { createReadStream, existsSync, statSync } from "node:fs"
import { createServer } from "node:http"
import { extname, join, normalize, resolve } from "node:path"

const PORT = Number(process.env.STORYBOOK_PORT ?? 6008)
// One build folder per port, so runs on different ports (STORYBOOK_PORT) can build at the same time.
const OUT = resolve(`node_modules/.cache/storybook-test-${PORT}`)

const build = spawnSync(
  "npx",
  ["storybook", "build", "--test", "--quiet", "--disable-telemetry", "-o", OUT],
  { stdio: ["ignore", "ignore", "inherit"] }
)
if (build.status !== 0) {
  console.error("storybook-for-tests: the Storybook build failed")
  process.exit(build.status ?? 1)
}

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".map": "application/json",
  ".txt": "text/plain; charset=utf-8",
}

createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url ?? "/", "http://x").pathname)
  let file = normalize(join(OUT, path))
  if (!file.startsWith(OUT)) return res.writeHead(403).end()
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html")
  if (!existsSync(file)) return res.writeHead(404).end()
  res.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" })
  createReadStream(file).pipe(res)
}).listen(PORT, () => console.log(`storybook-for-tests: serving ${OUT} on ${PORT}`))
