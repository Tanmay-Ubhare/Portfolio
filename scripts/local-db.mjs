import { DatabaseSync } from "node:sqlite";
import { readFileSync, readdirSync } from "node:fs";

// Use the exact hosted schema for the local development inbox and isolated tests.
export function setup(filename = ":memory:") {
  const db = new DatabaseSync(filename);
  const migrations = readdirSync("drizzle")
    .filter((x) => x.endsWith(".sql"))
    .sort();
  const version = db.prepare("PRAGMA user_version").get().user_version;
  for (let n = version; n < migrations.length; n++) {
    const sql = readFileSync("drizzle/" + migrations[n], "utf8");
    db.exec(
      "BEGIN;\n" + sql + "\nPRAGMA user_version=" + (n + 1) + "; COMMIT;",
    );
  }
  return {
    DB: {
      prepare: (query) => ({
        bind: (...params) => ({
          run: () => ({ meta: db.prepare(query).run(...params) }),
          first: () => db.prepare(query).get(...params),
        }),
      }),
    },
    db,
  };
}
