import { mkdir, copyFile } from 'node:fs/promises';
import { join } from 'node:path';

// Copies POST.json from the input directory to the output directory asynchronously.
async function main() {
  const inputDir = process.env.MAKEFUN_INPUT_DIR ?? process.env.MAKEFUN_BOT_DIR ?? '/bot';
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

  await mkdir(outputDir, { recursive: true });
  const src = join(inputDir, 'POST.json');
  const dest = join(outputDir, 'POST.json');
  await copyFile(src, dest);
  console.log(`Copied to ${dest}`);
}

main().catch((err) => {
  const inputDir = process.env.MAKEFUN_INPUT_DIR ?? process.env.MAKEFUN_BOT_DIR ?? '/bot';
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  const src = join(inputDir, 'POST.json');
  const dest = join(outputDir, 'POST.json');
  console.error(`Failed to copy from ${src} to ${dest}:`, err);
  process.exit(1);
});
