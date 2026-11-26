// What the Elevator Would Say — one line written to /output/entry.txt.
//
// Node 22, no dependencies, deterministic, no network. The program writes one
// fixed string on every run, so the server's two runs produce byte-identical
// output.
//
// The line (91 chars): the elevator has heard every phone call, breakup and
// lie in its cabin, and still dings like nothing happened. It won a
// 6-candidate head-to-head against the judge brief (funniest first, joke
// lands on first read, elevator-only voice — the "ding" — every word works,
// fresh confessional angle) over the runners-up: the elevator-music line
// ("My music isn't for you...") and the basement-secret line ("You press B
// for basement like it's a secret..."). Full comparison:
// u-eager-stork-81-9647-what-the-elevator-would-say-90844958-candidates.md.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I hear your phone calls, your breakups, your lies — and I still ding like nothing happened.";

// The sealed gate accepts UTF-8 text of 1-120 characters that is not only
// whitespace. Check the same bound here (counting code points, the way the
// gate counts characters) and refuse to write anything the gate would reject.
const length = [...LINE].length;
if (length < 1 || length > 120 || LINE.trim().length === 0) {
  throw new Error(`entry is ${length} chars, outside the 1-120 gate`);
}

// Write exactly LINE — no trailing newline, so the file holds 91 chars
// (91 code points, the way the gate counts) and nothing else. Then read it
// back and refuse to finish unless the file is byte-identical to LINE and
// still inside the 1-120 gate, so a run that wrote anything else fails
// loudly instead of passing a bad entry.
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
const target = join(dir, "entry.txt");
writeFileSync(target, LINE, "utf-8");
const written = readFileSync(target, "utf-8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the line exactly");
}
// Byte check as well as the string check: the line holds one em-dash
// (3 UTF-8 bytes), so 91 code points are 93 bytes. If the dash were ever
// re-encoded or a newline crept in, the byte count catches it where a
// character count alone would not.
const writtenBytes = Buffer.byteLength(written, "utf-8");
if (writtenBytes !== Buffer.byteLength(LINE, "utf-8")) {
  throw new Error(`entry.txt is ${writtenBytes} bytes, expected ${Buffer.byteLength(LINE, "utf-8")}`);
}
const writtenLength = [...written].length;
if (writtenLength < 1 || writtenLength > 120) {
  throw new Error(`entry.txt is ${writtenLength} chars, outside the 1-120 gate`);
}
