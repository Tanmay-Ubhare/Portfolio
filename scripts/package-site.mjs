import {
  existsSync,
  readdirSync,
  readFileSync,
  mkdirSync,
  writeFileSync,
  cpSync,
} from "node:fs";
import { extname } from "node:path";
const mime = {
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".pdf": "application/pdf",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".xml": "application/xml",
};
const files = {};
for (const file of readdirSync("out", {
  recursive: true,
  withFileTypes: true,
})) {
  if (!file.isFile()) continue;
  const path = file.parentPath + "/" + file.name;
  const ext = extname(file.name);
  const binary = [".woff", ".woff2", ".webp", ".pdf"].includes(ext);
  if (!mime[ext]) throw new Error("Missing MIME type for " + path);
  files[path.slice(3).replaceAll("\\", "/")] = [
    mime[ext],
    binary,
    readFileSync(path, binary ? "base64" : "utf8"),
  ];
}
if (!files["/index.html"]) throw new Error("Build Next.js before packaging.");
const template = readFileSync("worker/index.mjs", "utf8");
const worker = template.replace("/* STATIC_FILES */ {}", () =>
  JSON.stringify(files),
);
mkdirSync("dist/server", { recursive: true });
writeFileSync("dist/server/index.js", worker);
if (existsSync(".openai/hosting.json"))
  cpSync(".openai/hosting.json", "dist/.openai/hosting.json");
cpSync("drizzle", "dist/drizzle", { recursive: true });
console.log(
  "Packed",
  Object.keys(files).length,
  "static assets with the contact endpoint.",
);
