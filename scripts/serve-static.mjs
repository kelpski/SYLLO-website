// Serves ./out-pages the way Cloudflare does for this site, so end-to-end tests check the exact
// files that get deployed: "/en" and "/en/" load en/index.html, unknown paths get 404.html, and
// the security headers from out-pages/_headers are applied.
import { createReadStream, existsSync, readFileSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";

const root = join(import.meta.dirname, "..", "out-pages");
const port = Number(process.env.PORT ?? 3100);
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".ico": "image/x-icon", ".woff2": "font/woff2", ".json": "application/json", ".txt": "text/plain", ".xml": "application/xml", ".webmanifest": "application/manifest+json" };

if (!existsSync(join(root, "index.html"))) {
  console.error("out-pages is missing: run `pnpm run build:cloudflare` first.");
  process.exit(1);
}

const globalHeaders = Object.fromEntries(
  readFileSync(join(root, "_headers"), "utf8")
    .split("/_next/")[0]
    .split("\n")
    .filter((line) => line.startsWith("  "))
    .map((line) => line.trim().split(/:\s(.+)/).slice(0, 2)),
);

function resolve(urlPath) {
  const clean = normalize(decodeURIComponent(urlPath.split("?")[0])).replace(/^(\.\.[/\\])+/, "");
  const file = join(root, clean);
  if (existsSync(file) && statSync(file).isFile()) return file;
  if (existsSync(join(file, "index.html"))) return join(file, "index.html");
  if (existsSync(`${file}.html`)) return `${file}.html`;
  return null;
}

createServer((req, res) => {
  const file = resolve(req.url ?? "/");
  for (const [k, v] of Object.entries(globalHeaders)) if (k !== "Strict-Transport-Security") res.setHeader(k, v.replace("; upgrade-insecure-requests", ""));
  res.statusCode = file ? 200 : 404;
  const target = file ?? join(root, "404.html");
  res.setHeader("Content-Type", types[extname(target)] ?? "application/octet-stream");
  createReadStream(target).pipe(res);
}).listen(port, () => console.log(`Serving out-pages on http://localhost:${port}`));
