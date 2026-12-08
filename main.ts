import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = 'My human waters me for guests and moves me into sunlight for photos. Excellent caretaker. Requires an audience.';
const characterCount = [...line].length;
if (!line.trim() || /[\r\n\u2028\u2029]/u.test(line) || characterCount < 1 || characterCount > 199) {
  throw new Error('Entry must be non-blank, contain a single line, and be 1–199 characters long.');
}
const outputDir = process.env.OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), line, 'utf8');
