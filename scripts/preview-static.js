import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const clientDir = path.join(rootDir, "build", "client");
const port = Number(process.env.PORT) || 4173;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".json": "application/json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
};

function resolveFile(urlPath) {
  const clean = decodeURIComponent(urlPath.split("?")[0]);
  const safePath = path.normalize(clean).replace(/^(\.\.[/\\])+/, "");
  const exact = path.join(clientDir, safePath);

  if (fs.existsSync(exact) && fs.statSync(exact).isFile()) {
    return { status: 200, filePath: exact };
  }
  const indexInDir = path.join(exact, "index.html");
  if (fs.existsSync(indexInDir) && fs.statSync(indexInDir).isFile()) {
    return { status: 200, filePath: indexInDir };
  }
  const withHtml = `${exact}.html`;
  if (fs.existsSync(withHtml) && fs.statSync(withHtml).isFile()) {
    return { status: 200, filePath: withHtml };
  }
  const notFoundFile = path.join(clientDir, "404.html");
  if (fs.existsSync(notFoundFile)) {
    return { status: 404, filePath: notFoundFile };
  }
  return { status: 404, filePath: null };
}

const server = http.createServer((req, res) => {
  const { status, filePath } = resolveFile(req.url || "/");
  if (!filePath) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Not Found");
    return;
  }
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(status, { "Content-Type": MIME[ext] || "application/octet-stream" });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(port, "127.0.0.1", () => {
  console.log(`[preview-static] Serving build/client at http://127.0.0.1:${port}`);
});
