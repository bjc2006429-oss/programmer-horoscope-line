// Entry for "Funniest One-Line Programmer Horoscope" (make.fun).
// One original line: a horoscope for a programmer, under 160 characters.
// It reads like a real horoscope until the last few words — Mercury enters
// the deploy pipeline, sudden clarity at 3 a.m. — then the forecast turns:
// a senior dev calls it "a learning opportunity." Second person, forecast
// voice, real developer life, and none of the stock lines (no 404, no
// coffee, no "have you tried turning it off and on"). The horoscope voice
// holds until the last few words, where the joke lands. 141 characters
// (gate: 1-159), verified by two local runs with identical output.
//
// Deterministic, Node 22 standard library only, no network. It writes the
// single line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
// and prints it. Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Mercury enters your deploy pipeline this week: expect sudden clarity at 3 a.m., followed by a senior dev calling it 'a learning opportunity.'";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 159 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-159 gate`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY} (${chars} chars)`);
}

main();
