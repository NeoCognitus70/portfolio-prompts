// Only the non-release job calls this helper. npm checks for duplicate
// versions even during a dry run, after the real release has gone live.
import { appendFileSync, readFileSync, realpathSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const PACKAGE = 'portfolio-kanban-generator';
const isObject = value => value !== null && typeof value === 'object' && !Array.isArray(value);

function stableVersion(version) {
  if (typeof version !== 'string') return false;
  const parts = version.split('.');
  return parts.length === 3 && parts.every(part =>
    /^(0|[1-9][0-9]*)$/.test(part) && Number.isSafeInteger(Number(part)));
}

export async function stagingDecision(manifest, request = fetch) {
  if (manifest?.name !== PACKAGE || !stableVersion(manifest.version)) {
    throw new Error('Expected the Kanban package and a stable version in the local manifest');
  }

  const response = await request(`https://registry.npmjs.org/${PACKAGE}`, {
    signal: AbortSignal.timeout(10_000),
    credentials: 'omit',
    redirect: 'error',
  });
  if (response.status !== 200) throw new Error(`npm registry returned HTTP ${response.status}`);

  const metadata = await response.json();
  const versions = metadata?.versions;
  if (metadata?.name !== PACKAGE || !isObject(versions) || !Object.keys(versions).length) {
    throw new Error('Invalid npm registry package or missing version history');
  }
  for (const [key, entry] of Object.entries(versions)) {
    if (!stableVersion(key) || entry?.name !== PACKAGE || entry.version !== key) {
      throw new Error('Inconsistent npm registry version entry');
    }
  }
  // A tag can lag behind a release. It cannot establish publication on its own.
  const tags = metadata['dist-tags'];
  if (tags !== undefined && (!isObject(tags) || Object.values(tags).some(
    target => typeof target !== 'string' || !Object.hasOwn(versions, target)))) {
    throw new Error('Inconsistent npm registry tags');
  }

  if (!Object.hasOwn(versions, manifest.version)) return 'unpublished';
  const entry = versions[manifest.version];
  if (Object.hasOwn(entry, 'deprecated') && entry.deprecated !== '') {
    throw new Error('Cannot skip the dry run for a deprecated or ambiguous version');
  }
  return 'published';
}

if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const manifest = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
  const decision = await stagingDecision(manifest);
  const reason = decision === 'published'
    ? 'already published on npm. Skipping only the staging dry run.'
    : 'absent from the npm version history. Staging dry run required.';
  const message = `${PACKAGE}@${manifest.version} is ${reason}`;
  console.log(message);
  appendFileSync(process.env.GITHUB_STEP_SUMMARY, message + '\n');
  appendFileSync(process.env.GITHUB_OUTPUT, `decision=${decision}\n`);
}
