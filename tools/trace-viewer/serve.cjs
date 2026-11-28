"use strict";
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const port = Number(process.argv[2] || 4173);
if (!Number.isInteger(port) || port < 1024 || port > 65535) throw new Error("Choose a port between 1024 and 65535.");
const root = path.join(__dirname, "dist/browser");
if (!fs.existsSync(path.join(root, "index.html"))) throw new Error("Build the Angular app first: npm run build in tools/trace-viewer.");
const files = new Set(fs.readdirSync(root).filter(name => /\.(html|css|js|svg|ico)$/u.test(name)));
const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript" };
const server = http.createServer((req, res) => {
  let name;
  try { name = decodeURIComponent(new URL(req.url, "http://localhost").pathname).slice(1) || "index.html"; }
  catch { res.writeHead(400).end(); return; }
  if (!["GET", "HEAD"].includes(req.method) || !files.has(name)) { res.writeHead(404).end(); return; }
  fs.readFile(path.join(root, name), (error, data) => {
    if (error) { res.writeHead(404).end(); return; }
    res.writeHead(200, { "Content-Type": `${types[path.extname(name)]}; charset=utf-8`, "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" });
    res.end(req.method === "HEAD" ? undefined : data);
  });
});
server.listen(port, "127.0.0.1", () => process.stdout.write(`Resolver Inspector (Angular): http://127.0.0.1:${port}\n`));
