// news-image-20261203 entry (Node 22, standard library only): the image is the
// entry.png beside this file, and the program copies it to /output/entry.png.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const source = new URL('./entry.png', import.meta.url);
const dest = join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'entry.png');

copyFileSync(source, dest);

// Self-check: read the written file back and make sure it is a complete,
// intact PNG — same byte size as the source and the PNG signature intact.
// A truncated or corrupted copy fails loudly instead of shipping silently.
const written = readFileSync(dest);
const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const sizeOk = written.length === statSync(source).size;
const signatureOk = PNG_SIGNATURE.every((byte, i) => written[i] === byte);
if (!sizeOk || !signatureOk) {
  throw new Error(`entry.png self-check failed: copied file is incomplete or not a valid PNG (size ok: ${sizeOk}, signature ok: ${signatureOk})`);
}
