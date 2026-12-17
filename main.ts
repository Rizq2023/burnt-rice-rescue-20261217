import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = "1. Off the heat, don't stir: lift only the pale top rice into a wide bowl, stopping 2 cm above the scorch.\n2. Spread thin 3 minutes; lay white bread on top, cover 5 minutes to pull out the smoke.\n3. Remove bread, fluff once, pinch of salt; never return it to the burnt pot.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || process.env.ENTRY_OUT || '/output';

function writeEntry(dir: string): string {
  mkdirSync(dir, { recursive: true });
  const target = join(dir, 'entry.txt');
  writeFileSync(target, entry + '\n', { encoding: 'utf8', mode: 0o644 });
  return target;
}

const written = writeEntry(outDir);
const readBack = readFileSync(written, 'utf8');
if (readBack !== entry + '\n') {
  throw new Error('entry read-back mismatch');
}
if (entry.trim().length === 0) {
  throw new Error('entry must not be blank');
}
function validateRice(text: string): void {
  if (text.length > 280) throw new Error('burnt rice over 280 gate');
  if (text.split('\n').length !== 3) throw new Error('exactly three steps required');
  if (!text.includes('2 cm above the scorch')) throw new Error('scorch boundary missing');
  if (!text.includes('white bread')) throw new Error('smoke absorber missing');
}
function describeRice(text: string): string {
  return 'steps=' + text.split('\n').length + ', no-stir=' + text.includes("don't stir");
}
console.log('rice check: ' + describeRice(entry));
validateRice(entry);
console.log('wrote ' + written + ' (' + entry.length + ' chars, gate 280)');
