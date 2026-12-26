// On Windows, Next's static export writes prefetch files as `__next.demo/__PAGE__.txt`,
// but the browser requests `__next.demo.__PAGE__.txt`. Copy them to the requested name.
// Does nothing on systems where the names are already right.
import { copyFileSync, readdirSync } from "node:fs";
import { join, sep } from "node:path";

for (const file of readdirSync("out", { recursive: true })) {
  const parts = file.split(sep);
  const i = parts.findIndex((p) => p.startsWith("__next."));
  if (i < 0 || i === parts.length - 1 || !file.endsWith(".txt")) continue;
  copyFileSync(join("out", file), join("out", ...parts.slice(0, i), parts.slice(i).join(".")));
}
