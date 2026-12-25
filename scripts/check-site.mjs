import { strict as assert } from "node:assert";
import { readFileSync, readdirSync } from "node:fs";
import { setup } from "./local-db.mjs";
import worker from "../dist/server/index.js";
const { db, DB } = setup();
const site = "https://portfolio.test";
const get = (path, options) =>
  worker.fetch(new Request(site + path, options), { DB });
let count = 0;
for (const f of readdirSync("out", { recursive: true, withFileTypes: true })) {
  if (!f.isFile()) continue;
  const file = f.parentPath + "/" + f.name;
  const path = file
    .slice(3)
    .replaceAll("\\", "/")
    .replace(/index\.html$/, "");
  const result = await get(path);
  assert.equal(result.status, 200, path);
  assert.ok(
    Buffer.from(await result.arrayBuffer()).equals(readFileSync(file)),
    path,
  );
  count++;
}
assert.equal((await get("/missing/")).status, 404);
assert.equal((await get("/api/contact")).status, 405);
const result = await get("/api/contact", {
  method: "POST",
  headers: { "Content-Type": "application/json", origin: site },
  body: JSON.stringify({
    name: "Test",
    email: "sample@example.com",
    id: crypto.randomUUID(),
    message: "Testing local worker",
  }),
});
assert.equal(result.status, 201);
assert.equal(
  db.prepare("SELECT message FROM contact_messages").get().message,
  "Testing local worker",
);
db.close();
console.log(
  "Verified",
  count,
  "exported files, navigation and a locally persisted message.",
);
