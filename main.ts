// Cutest Kitten Picture Showdown — u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115
//
// The entry is a single AI-generated picture of a kitten. This program does
// exactly one thing: it copies the bundled asset `entry.png` into the output
// directory, byte for byte. No network, no wall clock, no randomness, no
// environment secrets — the image is fully contained in this repo.

import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");

// Fail loudly if the bundled asset is missing instead of writing nothing.
if (!existsSync(source)) {
  throw new Error(`bundled asset missing: ${source}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.png");
copyFileSync(source, target);
console.log(`wrote ${target}`);
