import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const dir = process.argv[2] ?? "specs";
const files = readdirSync(dir).filter((f) => f.endsWith(".yaml"));
if (files.length === 0) process.exit(1);
let count = 0;
for (const f of files) {
  count += (readFileSync(join(dir, f), "utf8").match(/^\s+\//gm) ?? []).length;
}
console.log(`openapi_endpoints_total ${count}`);