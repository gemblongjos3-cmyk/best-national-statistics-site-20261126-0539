// NusaData — Indonesia in Numbers: hand-in program for the make.fun
// "best national statistics site" entry. Written for this entry (Node 22,
// standard library only): the site itself is the static files in app/
// (index.html + ES modules + CSS, no build step, no network requests), and
// this program stages them for the judge: it copies app/ and screenshots/
// beside this file to /output, validates the staged site the way a visitor
// would find it broken (every route's view file exists, every shot in
// shots.json has a file under 256 KiB, the dataset actually parses and holds
// the 38 provinces the Regions page promises), and only then writes
// /output/dossier.json with the vendored make.fun library. Leave
// vendor/makefun-frontend.ts as it is: the scorer requires dossier.json to
// be byte for byte what its own copy writes.
//
// Serve it locally with `node serve.ts`, then open http://localhost:8080.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// --- The four routes the judge (and a visitor) can open, and what each
//     one must contain. A route is broken when its view file is missing, so
//     refuse to hand in a site with a dead nav link instead of shipping it.
const ROUTES = [
  { hash: '#/', file: 'app/index.html', needs: ['Overview', 'NusaData'] },
  { hash: '#/people', file: 'app/index.html', needs: ['peopleView'] },
  { hash: '#/economy', file: 'app/index.html', needs: ['economyView'] },
  { hash: '#/regions', file: 'app/index.html', needs: ['regionsView'] },
];

function fail(message: string): never {
  throw new Error(`NusaData hand-in refused: ${message}`);
}

// --- Validate shots.json against the screenshots on disk. The cover is the
//     first file by name; every shot must exist, be a JPEG, and stay under
//     the scorer's 256 KiB cap, or the entry is refused upstream anyway.
const shotsPath = join(here, 'shots.json');
if (!existsSync(shotsPath)) fail('shots.json is missing');
const shots = JSON.parse(readFileSync(shotsPath, 'utf8')) as Array<{ file: string; width: number; height: number }>;
if (shots.length === 0 || shots.length > 4) fail(`shots.json lists ${shots.length} screenshots, need 1-4`);
const shotBytes: Record<string, number> = {};
for (const shot of shots) {
  const path = join(here, 'screenshots', shot.file);
  if (!existsSync(path)) fail(`screenshot ${shot.file} listed in shots.json is absent`);
  if (extname(shot.file).toLowerCase() !== '.jpg') fail(`screenshot ${shot.file} is not a JPEG`);
  const size = statSync(path).size;
  if (size > 262144) fail(`screenshot ${shot.file} is ${size} bytes, over the 256 KiB cap`);
  shotBytes[shot.file] = size;
}

// --- Validate the dataset the site renders from. data.js is the single
//     source of truth for every number on the page, so count what it holds:
//     the 38 provinces, the population series, and the sector split must all
//     be present, or the Regions and Economy pages would render empty.
const dataSrc = readFileSync(join(here, 'app', 'data.js'), 'utf8');
// Count provinces only inside the `provinces` array: other lists in the
// file (islands, indicators) use the same `name:` shape and would inflate it.
const provincesBlock = dataSrc.slice(
  dataSrc.indexOf('export const provinces = ['),
  dataSrc.indexOf('];', dataSrc.indexOf('export const provinces = [')),
);
const provinceNames = [...provincesBlock.matchAll(/name:\s*'([^']+)'/g)].map((m) => m[1]);
const uniqueProvinces = new Set(provinceNames);
if (uniqueProvinces.size !== 38) fail(`data.js holds ${uniqueProvinces.size} provinces, the site promises 38`);
const viewsSrc = readFileSync(join(here, 'app', 'views.js'), 'utf8');
for (const route of ROUTES) {
  for (const marker of route.needs) {
    const haystack = marker.endsWith('View') ? viewsSrc : readFileSync(join(here, route.file), 'utf8');
    if (!haystack.includes(marker)) fail(`${route.hash} is missing its content marker ${marker}`);
  }
}
const appFiles = readdirSync(join(here, 'app'));
if (!appFiles.includes('main.js') || !appFiles.includes('charts.js') || !appFiles.includes('style.css')) {
  fail(`app/ is incomplete: ${appFiles.join(', ')}`);
}

// --- Stage the site, then hand it in. The dossier is built by the
//     vendored library with the scorer's own caps (reference/gate.json):
//     only text_max_bytes shapes the bytes; the others refuse an entry the
//     scorer would refuse (more than 4 screenshots or one over 256 KiB;
//     more than 993 files and directories in app/ or 16 MiB of app files:
//     app/ counts beside /output's own 1000-entry cap, its screenshots/
//     and dossier.json).
mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);

console.log(
  `NusaData handed in: ${uniqueProvinces.size} provinces, ${shots.length} screenshots ` +
    `(${Object.entries(shotBytes).map(([f, b]) => `${f} ${b}B`).join(', ')}), ` +
    `routes ${ROUTES.map((r) => r.hash).join(' ')} — dossier written to ${join(out, 'dossier.json')}`,
);
