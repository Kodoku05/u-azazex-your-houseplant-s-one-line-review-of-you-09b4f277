import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = 'My human waters me for guests and moves me into sunlight for photos. Excellent caretaker. Requires an audience.';
const outputDir = process.env.OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), line, 'utf8');
