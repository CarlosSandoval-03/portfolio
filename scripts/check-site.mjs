#!/usr/bin/env node
import { setTimeout as sleep } from 'node:timers/promises';
import { parseArgs } from 'node:util';

const PAGES = ['/', '/projects', '/blog', '/about'];
const MISSING_PAGE = '/this-page-does-not-exist';

const REQUIRED_HEADERS = {
  'strict-transport-security': /max-age=\d+/,
  'content-security-policy': /frame-ancestors 'none'/,
  'x-content-type-options': /^nosniff$/,
  'x-frame-options': /^DENY$/,
  'referrer-policy': /\S/,
  'permissions-policy': /\S/,
};

const DEPLOY_ATTEMPTS = 10;
const DEPLOY_RETRY_DELAY_MS = 6_000;
const REQUEST_TIMEOUT_MS = 10_000;

const { values: options } = parseArgs({
  options: {
    url: { type: 'string', default: 'https://csandovalc.dev' },
    'expect-commit': { type: 'string' },
  },
});

const request = (path) =>
  fetch(new URL(path, options.url), {
    redirect: 'manual',
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

async function checkPage(path) {
  const response = await request(path);
  const failures = [];

  if (response.status !== 200) {
    failures.push(`${path} responded ${response.status}`);
  }

  for (const [name, pattern] of Object.entries(REQUIRED_HEADERS)) {
    const value = response.headers.get(name);
    if (!value || !pattern.test(value)) {
      failures.push(`${path} has an invalid ${name} header: ${value}`);
    }
  }

  return failures;
}

async function checkNotFound(path) {
  const response = await request(path);
  return response.status === 404
    ? []
    : [`${path} responded ${response.status}, expected 404`];
}

const reportUnreachable = (check) => (path) =>
  check(path).catch((error) => [
    `${path} is unreachable: ${error.cause?.code ?? error.message}`,
  ]);

async function readDeployedCommit() {
  try {
    const response = await request('/version.json');
    const { commit } = response.ok ? await response.json() : {};
    return commit;
  } catch {
    return undefined;
  }
}

async function waitForCommit(expectedCommit) {
  for (let attempt = 1; attempt <= DEPLOY_ATTEMPTS; attempt += 1) {
    if ((await readDeployedCommit()) === expectedCommit) return [];
    if (attempt < DEPLOY_ATTEMPTS) await sleep(DEPLOY_RETRY_DELAY_MS);
  }

  return [`/version.json never reported commit ${expectedCommit}`];
}

const deployFailures = options['expect-commit']
  ? await waitForCommit(options['expect-commit'])
  : [];

const pageFailures = await Promise.all([
  ...PAGES.map(reportUnreachable(checkPage)),
  reportUnreachable(checkNotFound)(MISSING_PAGE),
]);

const failures = [...deployFailures, ...pageFailures.flat()];

if (failures.length > 0) {
  console.error(failures.join('\n'));
  process.exit(1);
}

console.log(`${options.url} is healthy`);
