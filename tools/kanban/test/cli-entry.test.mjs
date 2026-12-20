// PP-43: the CLI must run however it is started. On Linux, `npx` and npm scripts start a bin
// through a `node_modules/.bin/<name>` symlink, so `process.argv[1]` is the symlink path while
// `import.meta.url` is the real file. A guard that compares the two literally exits 0 having done
// nothing, which turned every CI drift-gate into a silent pass (P-13, 2026-09-22 and 2026-12-20).
// These tests start the real CLI as a child process and treat silence as failure.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { appendFileSync, cpSync, mkdirSync, mkdtempSync, rmSync, symlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const CLI = join(import.meta.dirname, '..', 'generate-kanban.mjs');
const FIXTURE = join(import.meta.dirname, 'fixtures', 'risk-block');
const ARGS = ['--project', 'riskdemo', '--dialect', 'risk-block'];

function stage() {
  const dir = mkdtempSync(join(tmpdir(), 'kanban-cli-'));
  cpSync(FIXTURE, dir, { recursive: true });
  return { dir, cleanup: () => rmSync(dir, { recursive: true, force: true }) };
}

function cli(entry, args, cwd) {
  const r = spawnSync(process.execPath, [entry, ...args], { cwd, encoding: 'utf8' });
  return { status: r.status, out: `${r.stdout}${r.stderr}` };
}

/** A bin-style link: no extension, like `node_modules/.bin/generate-kanban`. */
function binLink(t, dir) {
  const link = join(dir, '.bin', 'generate-kanban');
  mkdirSync(join(dir, '.bin'));
  try {
    symlinkSync(CLI, link, 'file');
  } catch (e) {
    if (e.code === 'EPERM' || e.code === 'EACCES') {
      t.skip(`symlinks unavailable here (${e.code}); the Linux CI run is binding`);
      return undefined;
    }
    throw e;
  }
  return link;
}

function assertGate(entry, dir) {
  const gen = cli(entry, ARGS, dir);
  assert.equal(gen.status, 0, gen.out);
  assert.match(gen.out, /^kanban: (created|updated|already in sync)/m, `generate printed nothing:\n${gen.out}`);

  const ok = cli(entry, ['--check', ...ARGS], dir);
  assert.equal(ok.status, 0, ok.out);
  assert.match(ok.out, /^kanban: in sync/m, `--check printed no result line:\n${ok.out}`);

  appendFileSync(join(dir, 'riskdemo_implementation-kanban_v1.html'), 'x');
  const drift = cli(entry, ['--check', ...ARGS], dir);
  assert.equal(drift.status, 1, `a drifted board must fail --check:\n${drift.out}`);
  assert.match(drift.out, /^kanban: FAILED/m, drift.out);
}

test('the CLI runs when started by its real .mjs path', () => {
  const s = stage();
  try {
    assertGate(CLI, s.dir);
  } finally {
    s.cleanup();
  }
});

test('the CLI runs when started through a bin-style symlink (npx and npm scripts on Linux)', (t) => {
  const s = stage();
  try {
    const link = binLink(t, s.dir);
    if (link) assertGate(link, s.dir);
  } finally {
    s.cleanup();
  }
});
