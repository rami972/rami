// Usage: node 3_unpack.mjs   -> creates ./ExpenseFlow with the full project (needs Node 18+).
import { readFileSync, writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { dirname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const files = JSON.parse(readFileSync(resolve(here, "2_expenseflow-project.json"), "utf8"));
const out = resolve(process.argv[2] ?? here);
let n = 0;
for (const [rel, text] of Object.entries(files)) {
  const target = resolve(out, rel);
  if (!target.startsWith(out + sep)) throw new Error(`Refusing unsafe path: ${rel}`); // never write outside the output folder
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, text);
  if (rel.endsWith(".sh")) chmodSync(target, 0o755);
  n++;
}
console.log(`Created ${n} files in ${resolve(out, "ExpenseFlow")}`);
console.log("Next: open 1_README.md, then cd ExpenseFlow and follow documentation/SETUP_GUIDE.md");
