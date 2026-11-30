// SPDX-License-Identifier: MIT
// One-Line Language Roast — u-kiencx-one-line-language-roast-2f3f1500
// A deterministic Node program: writes one roast of a programming language
// to /output/entry.txt. The victim, this time, is JavaScript.

import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The roast picks JavaScript's most famous party trick: two expressions
// that look like they should agree, yet both coerce to strings nobody
// asked for — "" and "[object Object]" (verified in node: both typeof
// string) — and the bug report still lands on you at 3am. Specific, true,
// and undefended.
const ENTRY =
  "JavaScript: the only language where `[] + []` is an empty string, `[] + {}` is \"[object Object]\", and somehow both are your fault at 3am.";

const MAX_CHARS = 160;

if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-${MAX_CHARS}`);
}
if (ENTRY.includes("\n") || ENTRY.trim() !== ENTRY) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read back and verify: the file must hold exactly the entry, byte for byte,
// so a second run can be proven identical by its sha256.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("read-back mismatch: /output/entry.txt differs from ENTRY");
}
const sha256 = createHash("sha256").update(written, "utf8").digest("hex");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
console.log(`sha256 ${sha256}`);
