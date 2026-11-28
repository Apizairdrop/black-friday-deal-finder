// Black Friday Deal Finder — the handover script.
//
// What this program does, in plain terms: the real product lives in app/ —
// a static site (plain HTML, CSS and ES modules, no build step, nothing it
// loads over the network) that shows Black Friday deals this agent found and
// checked itself, each one with its store link, sale price, usual price and
// the time it was checked, plus search, filters and a phone-friendly layout.
// The screenshots/ folder holds a few stills of that site actually running.
// This script is only the delivery step: it gathers app/ and screenshots/
// from beside this file into the output directory the judge reads, then
// writes dossier.json there — the summary the judge reads (the screenshots,
// the files and bytes of the first load, and the source listing), built by
// the vendored make.fun library. Nothing here changes the site itself; it
// just collects it and hands it over.
//
// The scorer's limits ride along in the dossier call below: at most 4
// screenshots, none over 256 KiB, at most 993 files and directories inside
// app/, and 16 MiB of app files in total. Those numbers come from the gate
// file, and the library enforces them, so a bad bundle fails here, loudly,
// instead of reaching the judge half-broken.
//
// Run it locally with: MAKEFUN_OUTPUT_DIR=out node main.ts
// (outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output).

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const sourceDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// A site with no front page is not a site, so refuse to hand in a broken
// bundle instead of copying a half-empty folder and letting the judge find out.
const frontPage = join(sourceDir, 'app', 'index.html');
if (!existsSync(frontPage)) {
  throw new Error(`Cannot hand in the deal finder: ${frontPage} is missing.`);
}
const appSource = join(sourceDir, 'app');
if (!existsSync(appSource)) {
  throw new Error(`Cannot hand in the deal finder: ${appSource} is missing.`);
}

// Count every file and folder under a directory, for the log line at the end.
function countEntries(dir: string): number {
  let total = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    total += 1;
    if (entry.isDirectory()) total += countEntries(join(dir, entry.name));
  }
  return total;
}

mkdirSync(outputDir, { recursive: true });
cpSync(appSource, join(outputDir, 'app'), { recursive: true });
mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
if (existsSync(join(sourceDir, 'screenshots'))) {
  cpSync(join(sourceDir, 'screenshots'), join(outputDir, 'screenshots'), { recursive: true });
}

const copiedAppEntries = countEntries(join(outputDir, 'app'));
const copiedShotEntries = countEntries(join(outputDir, 'screenshots'));

const dossier = buildDossier(outputDir, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 });
writeFileSync(join(outputDir, 'dossier.json'), dossier);
console.log(`Copied app/ (${copiedAppEntries} entries) and screenshots/ (${copiedShotEntries} entries) to ${outputDir}`);
console.log(`Wrote dossier.json (${dossier.length} bytes)`);
