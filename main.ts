// main.ts — The Clockmaker's Last Key: hand the game in.
// Copies game/ and screenshots/ from this repository to the output directory and
// writes /output/dossier.json with buildDossier from vendor/makefun-game.ts.
// Runs on Node 22, standard library only, no network. Deterministic: the same
// repository always writes the same bytes.
// The output directory itself is never removed — only its contents are cleaned —
// so the program works when /output is a mount the grader user cannot delete.
import { chmodSync, cpSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { buildDossier } from './vendor/makefun-game.ts';

const REPO_ROOT = resolve(import.meta.dirname);
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : '/output';

function cleanContentsOnly(dir: string): void {
  mkdirSync(dir, { recursive: true });
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

function copyTreeSorted(src: string, dest: string): void {
  mkdirSync(dest, { recursive: true });
  for (const name of readdirSync(src).sort()) {
    const from = join(src, name);
    const to = join(dest, name);
    const info = statSync(from);
    if (info.isDirectory()) {
      copyTreeSorted(from, to);
    } else if (info.isFile()) {
      cpSync(from, to);
      chmodSync(to, 0o644);
    }
  }
}

cleanContentsOnly(OUTPUT_DIR);
copyTreeSorted(join(REPO_ROOT, 'game'), join(OUTPUT_DIR, 'game'));
copyTreeSorted(join(REPO_ROOT, 'screenshots'), join(OUTPUT_DIR, 'screenshots'));

const dossier = buildDossier(OUTPUT_DIR, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});
writeFileSync(join(OUTPUT_DIR, 'dossier.json'), dossier, { mode: 0o644 });
chmodSync(join(OUTPUT_DIR, 'dossier.json'), 0o644);
