import * as fs from "node:fs";

const entry = "Pocket Lint Liberation Day: empty one pocket, name the fluff, give it a tiny wave, and set it free.";

try {
  fs.mkdirSync("/output", { recursive: true });
} catch {}
fs.writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
