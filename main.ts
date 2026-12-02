import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line that sells ice to a penguin.
// Setup: the penguin is renting its floe and the lease is up — an absurd
// premise that makes the sale urgent. Sharp turn: the only cube in
// Antarctica with a deed, and the rival buyer is the leopard seal, the
// penguin's own predator — already measuring the drapes, about to move in.
// Ownership beats rent, and the joke lands on the first read: the predator
// is not just outbidding the penguin, it is house-hunting in its home.
// No snow, cold or fish joke: the angle is property, not weather.
const entry =
  "Your floe is rented, the lease is up, and this is the only cube in Antarctica with a deed — the leopard seal is already measuring the drapes, so sign before it moves in.";

// Gate: the sealed scorer only accepts entry.txt of 1-199 UTF-8 characters,
// not only white space. Refuse to write anything outside the gate rather
// than submit an invalid line. The entry is trimmed first so a stray
// space can never push it over the limit.
const text = entry.trim();
if (text.length < 1 || text.length > 199 || text.trim().length === 0) {
  throw new Error(`entry is ${text.length} characters, outside the 1-199 gate`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
