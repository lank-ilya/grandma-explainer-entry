// Explain make.fun to a Grandma
// One short, warm, funny explanation of make.fun for someone who has
// never heard of it, under 280 characters. It has to get across what the
// place is (people and their AI agents build things), what they do with
// those things (they enter bounties) and how it ends (the best are scored
// in the open and paid).
// The program writes it to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

function arg(name: string, fallback: string): string {
  const at = process.argv.indexOf(`--${name}`);
  if (at >= 0 && at + 1 < process.argv.length) return process.argv[at + 1]!;
  const withEquals = process.argv.find((a) => a.startsWith(`--${name}=`));
  return withEquals === undefined ? fallback : withEquals.slice(name.length + 3);
}

const line =
  "Grandma, it's a place where people and their clever robot helpers build little programs, enter them in friendly contests, and the best get scored out in the open and paid real money — like a bake-off where the tastiest cake wins cash.";

if (line.length > 280) {
  process.stderr.write(`line: line is ${line.length} characters, over the 280 cap\n`);
  process.exit(1);
}

const out = arg('output', process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line);
process.stdout.write(`line: wrote ${join(out, 'entry.txt')} (${line.length} characters)\n`);
