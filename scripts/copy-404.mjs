import { copyFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const dist = resolve(process.cwd(), "dist");
const index = resolve(dist, "index.html");
const target = resolve(dist, "404.html");

if (!existsSync(index)) {
  console.error("copy-404: dist/index.html not found");
  process.exit(1);
}

copyFileSync(index, target);
console.log("copy-404: wrote dist/404.html");
