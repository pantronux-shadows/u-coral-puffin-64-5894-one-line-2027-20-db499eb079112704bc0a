import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const PREDICTION: string =
  "In 2027, Delaware will grant an AI agent legal personhood—not for its rights, but so its maker can't be sued.";

const charCount: number = [...PREDICTION].length;
if (charCount < 1 || charCount > 200 || PREDICTION.trim().length === 0) {
  throw new Error(`Invalid prediction length: ${charCount}`);
}

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), PREDICTION, 'utf8');
