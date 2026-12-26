import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const html = fs.readFileSync("build/client/index.html", "utf8");
const refs = [...html.matchAll(/(?:src|href)="(\/assets\/[^"]+\.js)"/g)].map((m) => m[1]);
const unique = [...new Set(refs)];

let totalGz = 0;
for (const ref of unique) {
  const buf = fs.readFileSync(path.join("build/client", ref));
  const gz = zlib.gzipSync(buf).length;
  totalGz += gz;
  console.log(`${ref}: ${(gz / 1024).toFixed(2)} KB gz`);
}
console.log(`TOTAL HOMEPAGE JS GZIPPED: ${(totalGz / 1024).toFixed(2)} KB`);
