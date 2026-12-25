import { copyFileSync, readdirSync } from "node:fs";
import { join, sep } from "node:path";

// Next's static export can leave Windows separators in segment filenames.
// The client requests a single dot-separated file beside each route's HTML.
if (process.platform === "win32") {
  for (const file of readdirSync("out", { recursive: true })) {
    const parts = file.split(sep);
    const start = parts.findIndex((part) => part.startsWith("__next."));
    if (start < 0 || start === parts.length - 1 || !file.endsWith(".txt")) continue;
    const route = join("out", ...parts.slice(0, start));
    copyFileSync(join("out", file), join(route, parts.slice(start).join(".")));
  }
}
