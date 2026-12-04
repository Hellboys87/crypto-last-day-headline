// crypto-last-day-headline
//
// A one-line program for the last edition anyone will ever print about
// crypto: it typesets a single newspaper headline for the day the whole
// market finally went to zero, and writes it to entry.txt inside the
// directory named by the MAKEFUN_OUTPUT_DIR environment variable.
//
// No network, no dependencies — just the final word, set in one line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The headline, composed the way a broadsheet desk builds one: a flat
// wire-service kicker first, then the human absurdity after the
// semicolon. Seventeen years of "crypto is dead" obituaries, and on
// the last day the truest believers still treat a flatline as a
// buying opportunity — only this dip is the final one.
const KICKER = "Bitcoin Flatlines at $0";
const MAIN_CLAUSE = "Undaunted, HODLers Queue to Buy the Final Dip";
const HEADLINE = `${KICKER}; ${MAIN_CLAUSE}`;

// The grader sets MAKEFUN_OUTPUT_DIR; when it is missing (a local dry
// run, say) fall back to the conventional /output mount.
function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.trim().length > 0 ? fromEnv : "/output";
}

function main(): void {
  const outputDir = resolveOutputDir();
  mkdirSync(outputDir, { recursive: true });

  const entryPath = join(outputDir, "entry.txt");
  writeFileSync(entryPath, HEADLINE + "\n", "utf8");

  console.log(`Final edition filed: ${entryPath}`);
  console.log(HEADLINE);
}

main();
