// The Sites build injects the static Next.js export into this ES module.
const files = /* STATIC_FILES */ {};
const response = (status) =>
  Response.json(
    { ok: status === 201 },
    { status, headers: { "Cache-Control": "no-store" } },
  );

export async function receive(request, db) {
  if (request.method !== "POST") return response(405);
  const source = request.headers.get("origin");
  if (
    (source && new URL(request.url).origin !== source) ||
    request.headers.get("sec-fetch-site") === "cross-site"
  )
    return response(403);
  if (
    request.headers.get("content-type")?.split(";")[0].trim() !==
    "application/json"
  )
    return response(415);
  if (Number(request.headers.get("content-length")) > 16000)
    return response(413);
  let fields;
  try {
    const reader = request.body.getReader();
    let bytes = 0,
      raw = "";
    const decoder = new TextDecoder();
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > 16000) {
        await reader.cancel();
        return response(413);
      }
      raw += decoder.decode(value, { stream: true });
    }
    fields = JSON.parse(raw + decoder.decode());
  } catch {
    return response(400);
  }
  if (
    !fields ||
    fields.website ||
    !["name", "email", "id", "message"].every(
      (k) => typeof fields[k] === "string",
    )
  )
    return response(400);
  const name = fields.name.trim(),
    email = fields.email.trim(),
    message = fields.message.trim(),
    id = fields.id;
  if (
    !name ||
    name.length > 90 ||
    !message ||
    message.length > 3000 ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !/^[-0-9a-f]{36}$/i.test(id)
  )
    return response(422);
  try {
    // A retry after a lost connection can safely reuse the submission ID.
    const result = await db
      .prepare(
        `INSERT OR IGNORE INTO contact_messages (id,name,email,message)
      SELECT ?,?,?,? WHERE (SELECT count(*) FROM contact_messages WHERE created_at>=datetime('now','-10 minutes') AND email=? COLLATE NOCASE)<4
      AND (SELECT count(*) FROM contact_messages WHERE created_at>=datetime('now','-1 minute'))<25`,
      )
      .bind(id, name, email, message, email)
      .run();
    if (result.meta.changes) return response(201);
    const duplicate = await db
      .prepare("SELECT 1 FROM contact_messages WHERE id=? AND email=?")
      .bind(id, email)
      .first();
    return response(duplicate ? 201 : 429);
  } catch {
    return response(503);
  }
}

export default {
  async fetch(request, env) {
    let path;
    try {
      path = decodeURIComponent(new URL(request.url).pathname);
    } catch {
      return response(400);
    }
    if (path === "/api/contact" || path === "/api/contact/")
      return receive(request, env.DB);
    if (!["GET", "HEAD"].includes(request.method)) return response(405);
    if (env.ASSETS) return env.ASSETS.fetch(request);
    if (!path.endsWith("/") && files[path + "/index.html"])
      return Response.redirect(
        new URL(path + "/", request.url).toString(),
        308,
      );
    if (path.endsWith("/")) path += "index.html";
    const file = files[path] || files["/404.html"];
    const headers = {
      "Content-Type": file[0],
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      "Cache-Control": path.startsWith("/_next/static/")
        ? "public,max-age=31536000,immutable"
        : "no-cache",
    };
    return new Response(
      request.method === "HEAD"
        ? null
        : file[1]
          ? Uint8Array.from(atob(file[2]), (b) => b.charCodeAt(0))
          : file[2],
      { status: files[path] ? 200 : 404, headers },
    );
  },
};
