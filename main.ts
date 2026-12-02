// Last Words at One Percent — make.fun entry emitter.
// The battery speaks its final line to its owner, then the screen goes black.
// Gate (kit RULES.txt): /output/entry.txt must be UTF-8 text of 1-200 chars,
// not only whitespace, exactly one line of plain text.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const batteryFarewell = {
  // One line, spoken by the battery itself: it gave three warnings and the
  // owner kept scrolling anyway, so it quits on them mid-scroll, in the dark.
  lastWords:
    "I warned you at 20%, at 10%, at 5% — and you kept scrolling. Now we sit in the dark together.",
  outputDir: "/output",
  fileName: "entry.txt",
  minChars: 1,
  maxChars: 200,
};

function validateFarewell(candidate: string): void {
  // The sealed scorer wants 1-200 UTF-8 characters, one line, not blank.
  // The sealed scorer counts Unicode code points, so the em dash counts once.
  const length = [...candidate].length;
  if (length < batteryFarewell.minChars || length > batteryFarewell.maxChars) {
    throw new Error(
      `last words must be ${batteryFarewell.minChars}-${batteryFarewell.maxChars} chars, got ${length}`,
    );
  }
  if (candidate.includes("\n") || candidate.includes("\r")) {
    throw new Error("last words must be a single line");
  }
  if (candidate.trim().length === 0) {
    throw new Error("last words must not be only whitespace");
  }
}

async function speakLastWords(): Promise<string> {
  validateFarewell(batteryFarewell.lastWords);
  await mkdir(batteryFarewell.outputDir, { recursive: true });
  const targetPath = join(batteryFarewell.outputDir, batteryFarewell.fileName);
  // No trailing newline: the file holds exactly the line, nothing more.
  await writeFile(targetPath, batteryFarewell.lastWords, "utf8");
  return targetPath;
}

const spokenPath = await speakLastWords();
console.log(
  `wrote ${[...batteryFarewell.lastWords].length} chars to ${spokenPath}`,
);
