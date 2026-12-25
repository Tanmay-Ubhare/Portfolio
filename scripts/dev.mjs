// Local server for Next development and for the standalone production build.
// The contact handler is shared with Sites. The local database is independent.
import { createServer } from "node:http";
import { mkdirSync } from "node:fs";
import { setup } from "./local-db.mjs";
import { receive } from "../worker/index.mjs";

const args = process.argv.slice(2);
const value = (name) =>
  args.includes(name) ? args[args.indexOf(name) + 1] : undefined;
const hostname = value("--hostname") || value("--host") || "127.0.0.1";
const port = Number(value("--port") || process.env.PORT || 3000);
const dev = !args.includes("--production");
mkdirSync(".local", { recursive: true });
const { DB } = setup(".local/contact.sqlite");
const app = dev
  ? (await import("next")).default({ dev: true, webpack: true, hostname, port })
  : null;
await app?.prepare();
const handle = app?.getRequestHandler();
const worker = dev ? null : (await import("../dist/server/index.js")).default;
createServer(async (req, res) => {
  try {
    const url = new URL(req.url, "http://" + req.headers.host);
    const api =
      url.pathname === "/api/contact" || url.pathname === "/api/contact/";
    if (!api && handle) return handle(req, res);
    const request = new Request(url, {
      method: req.method,
      headers: req.headers,
      body: req.method === "POST" ? req : undefined,
      duplex: "half",
    });
    const response = api
      ? await receive(request, DB)
      : await worker.fetch(request, { DB });
    res.writeHead(response.status, Object.fromEntries(response.headers));
    res.end(Buffer.from(await response.arrayBuffer()));
  } catch {
    res.writeHead(500);
    res.end("Request failed.");
  }
}).listen(port, hostname, () =>
  console.log("Portfolio at http://" + hostname + ":" + port),
);
