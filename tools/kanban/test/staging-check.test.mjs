import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { stagingDecision } from '../ci/staging-check.mjs';

const name = 'portfolio-kanban-generator';
const local = { name, version: '1.2.1' };
const older = { name, version: '1.2.0' };
const registry = {
  name,
  'dist-tags': { latest: older.version },
  versions: { [older.version]: older, [local.version]: local },
};
const respond = data => async () => Response.json(data);

test('exact entry wins even when latest is stale, using only the public registry', async () => {
  const decision = await stagingDecision(local, async (url, options) => {
    assert.equal(url, 'https://registry.npmjs.org/portfolio-kanban-generator');
    assert.equal(options.credentials, 'omit');
    assert.equal(options.redirect, 'error');
    assert.equal(options.headers, undefined);
    assert.ok(options.signal instanceof AbortSignal);
    return Response.json(registry);
  });
  assert.equal(decision, 'published');
});

test('missing stable version in a valid registry response needs the dry run', async () => {
  const candidate = { name, version: '1.2.2' };
  assert.equal(await stagingDecision(candidate, respond(registry)), 'unpublished');
});

test('invalid local package identity or unsupported version fails before network access', async () => {
  const unexpected = async () => assert.fail('unexpected registry lookup');
  for (const manifest of [
    { ...local, name: 'other' }, { name }, { name, version: 123 },
    ...['v1.2.1', '1.2', '01.2.1', '1.2.1-rc.1', '1.2.1+build', '1.2.1\n',
        '9007199254740992.0.0'].map(version => ({ name, version })),
  ]) {
    await assert.rejects(stagingDecision(manifest, unexpected), /manifest/);
  }
});

test('empty, malformed and inconsistent metadata never grants a skip or a dry run', async () => {
  for (const metadata of [
    null, {}, { ...registry, name: 'other' }, { name, versions: [] },
    { name, versions: {} }, { name, versions: { invalid: {} } },
    { ...registry, versions: { [local.version]: null } },
    { ...registry, versions: { [local.version]: older } },
    { ...registry, versions: { [local.version]: { ...local, name: 'other' } } },
    { ...registry, versions: { [older.version]: older, [local.version]: { ...local, deprecated: 'retired' } } },
    { ...registry, 'dist-tags': { latest: '1.2.2' } },
    { ...registry, 'dist-tags': { latest: [local.version] } },
  ]) {
    await assert.rejects(stagingDecision(local, respond(metadata)), /registry|deprecated/);
  }
});

test('registry errors, malformed JSON and timeouts propagate', async () => {
  for (const status of [206, 302, 404, 429, 500]) {
    await assert.rejects(stagingDecision(local, async () => Response.json(registry, { status })),
      new RegExp(String(status)));
  }
  await assert.rejects(stagingDecision(local, async () => new Response('{')), SyntaxError);
  const timeout = new DOMException('registry timeout', 'TimeoutError');
  await assert.rejects(stagingDecision(local, async () => { throw timeout; }), timeout);
});

test('the workflow entry point writes a fixed decision and explains the skip', t => {
  const dir = mkdtempSync(join(tmpdir(), 'kanban-check-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const output = join(dir, 'output');
  const summary = join(dir, 'summary');
  const manifest = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
  const versions = { [manifest.version]: { name, version: manifest.version } };
  // Preload the fixture in the child so the real CLI runs without registry access.
  const fixture = `globalThis.fetch = async () => Response.json(${JSON.stringify({ name, versions })});`;
  const result = spawnSync(process.execPath, [
    '--import', 'data:text/javascript,' + encodeURIComponent(fixture),
    join(import.meta.dirname, '..', 'ci', 'staging-check.mjs'),
  ], {
    env: { ...process.env, GITHUB_OUTPUT: output, GITHUB_STEP_SUMMARY: summary },
    encoding: 'utf8',
  });
  assert.equal(result.status, 0, result.stderr);
  assert.equal(readFileSync(output, 'utf8'), 'decision=published\n');
  const report = readFileSync(summary, 'utf8');
  assert.ok(report.includes(`${name}@${manifest.version}`));
  assert.match(report, /already published/);
});
