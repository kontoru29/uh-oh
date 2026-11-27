import { mkdirSync, writeFileSync } from "node:fs";

// One word an agent says when it is lost. Write it exactly as is.
const line = "undefined";

if (line.trim().length === 0) {
  throw new Error("entry line must not be blank");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
