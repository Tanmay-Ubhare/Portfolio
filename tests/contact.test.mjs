import { test } from "node:test";
import assert from "node:assert/strict";
import { setup } from "../scripts/local-db.mjs";
import { receive } from "../worker/index.mjs";
test("Contact validates input, limits bursts and never loses or duplicates retried submissions", async () => {
  const { DB, db } = setup();
  const data = {
    name: "Zoë O'Brian",
    email: "test@example.com",
    message: "One ☕ and a question?",
    website: "",
    id: crypto.randomUUID(),
  };
  const send = (
    overrides = {},
    origin = "https://portfolio.test",
    method = "POST",
  ) =>
    receive(
      new Request("https://portfolio.test/api/contact", {
        method,
        headers: { "Content-Type": "application/json", origin },
        body:
          method === "POST"
            ? JSON.stringify({ ...data, ...overrides })
            : undefined,
      }),
      DB,
    );
  assert.equal((await send({ name: " " })).status, 422);
  assert.equal((await send({ email: "bad" })).status, 422);
  assert.equal((await send({ message: "x".repeat(3001) })).status, 422);
  assert.equal((await send({ website: "spam" })).status, 400);
  assert.equal((await send({}, "https://other.test")).status, 403);
  assert.equal((await send({}, undefined, "GET")).status, 405);
  assert.equal((await send()).status, 201);
  assert.equal((await send()).status, 201);
  assert.equal(
    db.prepare("SELECT count(*) AS n FROM contact_messages").get().n,
    1,
  );
  assert.equal(
    db.prepare("SELECT message FROM contact_messages").get().message,
    data.message,
  );
  for (let i = 0; i < 3; i++)
    assert.equal((await send({ id: crypto.randomUUID() })).status, 201);
  assert.equal((await send({ id: crypto.randomUUID() })).status, 429);
  db.close();
});
