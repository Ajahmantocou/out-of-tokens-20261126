// Out of Tokens, Mid-Sentence — entry program.
//
// Writes one original funny line to /output/entry.txt.
// The line is a fixed string written by this program: no network, no
// randomness, no input files. Running it twice produces byte-identical
// output.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "Error: out of tokens. The punchline was in the part I could not afford.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
