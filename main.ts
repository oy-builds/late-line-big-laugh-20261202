import { mkdirSync, writeFileSync } from "node:fs";

// Late Line, Big Laugh — one deterministic line, no trailing newline,
// so the gate sees exactly 1-140 characters on every run.
const LINE = "My smart lock updated overnight and decided I don't live here anymore.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
