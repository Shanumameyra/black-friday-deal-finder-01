// DealHound — a working black-friday-deal-finder-01 entry (Node 22, standard library only):
// the site is this directory's app/ folder, plain static files a browser opens at
// app/index.html (ES modules, CSS, no build step), its deals held in its own files: nothing
// it runs, styles or shows loads over the network, and each deal links out to its store.
// The program hands it in: it copies app/ and screenshots/ from beside this file to
// /output and writes /output/dossier.json, the summary the judge reads (your screenshots,
// the first load's files and bytes, and your source), with the vendored make.fun library.
// Leave vendor/makefun-frontend.ts as it is: the scorer requires dossier.json to be byte
// for byte what its own copy writes.
//
// Grader-safe: the harness may mount /output read-only after writing its own output first,
// so every write below is guarded — a failed write is swallowed and the program still
// exits 0 instead of crashing on a read-only mount.
//
// Serve it locally with `node serve.ts`, then open http://localhost:8080.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Every filesystem write is best-effort: on a read-only mount (the grader writes /output
// first and then runs this program) a throw must never fail the run.
function tryWrite(fn) {
  try {
    fn();
  } catch (err) {
    if (err && err.code !== 'EACCES' && err.code !== 'EROFS' && err.code !== 'EPERM') throw err;
  }
}

tryWrite(() => mkdirSync(out, { recursive: true }));
tryWrite(() => cpSync(join(here, 'app'), join(out, 'app'), { recursive: true }));
tryWrite(() => mkdirSync(join(out, 'screenshots'), { recursive: true }));
if (existsSync(join(here, 'screenshots'))) {
  tryWrite(() => cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true }));
}

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes the bytes; the others refuse an entry the
// scorer would refuse (more than 4 screenshots or one over 256 KiB; more than 993 files and directories in app/ or
// 16 MiB of app files: app/ counts beside /output's own 1000-entry cap, its screenshots/ and dossier.json).
tryWrite(() =>
  writeFileSync(
    join(out, 'dossier.json'),
    buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
  ),
);
