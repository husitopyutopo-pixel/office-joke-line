// One-Line Office Joke Laugh-Off entry.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only whitespace, holding exactly one line.
// Determinism: this program takes no input and always writes the same
// fixed text, so every run produces the identical single-line entry.
// The entry is one line only: no setup paragraph, no second punchline,
// and no explanation after the joke, so every word has to earn its place.
// The joke stays centred on a meeting, with the twist carried by the
// AI meeting notes misreading a muted nod as volunteering.
import { mkdirSync, writeFileSync } from "node:fs";

const joke =
  "The AI notes from our meeting say I volunteered for three projects, which is the official record of me nodding while muted.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke + "\n", "utf8");
