import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Tell the rubber duck your bug. It already knows, and it is disappointed in you.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
