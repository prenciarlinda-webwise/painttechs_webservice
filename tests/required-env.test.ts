import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterAll, describe, expect, it } from 'vitest';
import { isValidGtmId } from '@/lib/gtm-id.mjs';
import { assertRequiredEnv, envProblems, OPTIONAL_ENV, REQUIRED_ENV } from '@/lib/required-env.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const read = (file: string) => fs.readFileSync(path.join(ROOT, file), 'utf8');
const SOURCE = /\.(ts|tsx|js|jsx|mjs|cjs|mts)$/;
const walk = (dir: string): string[] =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return walk(full);
    return SOURCE.test(entry.name) ? [full] : [];
  });

// A well-formed value for every required variable. None of them is a real one.
const GOOD: Record<string, string> = { NEXT_PUBLIC_GTM_ID: 'GTM-AB12CD3' };
const required = REQUIRED_ENV.map((v) => v.name);

const BAD_IDS: [string, unknown][] = [
  ['missing', undefined],
  ['empty', ''],
  ['prefix only', 'GTM-'],
  ['lower case', 'gtm-ab12cd3'],
  ['lower case suffix', 'GTM-ab12cd3'],
  ['a GA4 measurement ID', 'G-AB12CD34EF'],
  ['surrounding space', ' GTM-AB12CD3 '],
  ['two IDs', 'GTM-AB12CD3,GTM-ZZ99YY8'],
  ['the template placeholder', 'GTM-XXXXXXX'],
  ['not a string', 12345],
];

describe('the required variables', () => {
  it('are the container ID and nothing else', () => {
    expect(required).toEqual(['NEXT_PUBLIC_GTM_ID']);
    expect(Object.keys(GOOD)).toEqual(required);
  });

  it('pass when every one of them is set and well formed', () => {
    expect(isValidGtmId(GOOD.NEXT_PUBLIC_GTM_ID)).toBe(true);
    expect(envProblems(GOOD)).toEqual([]);
    expect(() => assertRequiredEnv(GOOD)).not.toThrow();
  });

  it.each(BAD_IDS)('stop the build when the container ID is %s, and name it', (_label, value) => {
    expect(isValidGtmId(value)).toBe(false);
    const env = { ...GOOD, NEXT_PUBLIC_GTM_ID: value as string | undefined };
    expect(envProblems(env)).toHaveLength(1);
    expect(() => assertRequiredEnv(env)).toThrow(/1 required environment variable is missing or malformed\.\n {2}- NEXT_PUBLIC_GTM_ID must be /);
  });

  it('name every variable that is wrong in one error, not only the first', () => {
    const second = { name: 'SECOND', isValid: (v: unknown) => v === 'ok', expected: 'ok', why: 'a test' };
    const both = [...REQUIRED_ENV, second];
    expect(() => assertRequiredEnv({ NEXT_PUBLIC_GTM_ID: 'G-AB12CD34EF' }, both)).toThrow(
      /2 required environment variables are missing[\s\S]*NEXT_PUBLIC_GTM_ID must be .* it is set to "G-AB12CD34EF"[\s\S]*SECOND must be ok, but it is not set/,
    );
  });
});

// The check as the build runs it: a Node script, before Next starts.
describe('scripts/check-env.mjs', () => {
  const folders: string[] = [];
  afterAll(() => folders.forEach((folder) => fs.rmSync(folder, { recursive: true, force: true })));

  // Runs in a folder of its own, with nothing in the environment but what the test gives it,
  // so the .env files and the variables of the checkout the tests run from are never read.
  function check(env: Record<string, string>, files: Record<string, string> = {}) {
    const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'check-env-'));
    folders.push(folder);
    for (const [name, text] of Object.entries(files)) fs.writeFileSync(path.join(folder, name), text);
    const run = spawnSync(process.execPath, [path.join(ROOT, 'scripts/check-env.mjs')], {
      cwd: folder,
      env: { PATH: process.env.PATH ?? '', NODE_ENV: 'production', ...env },
      encoding: 'utf8',
    });
    return { status: run.status, out: run.stdout, err: run.stderr };
  }
  const asFile = (env: Record<string, string>) => Object.entries(env).map(([name, value]) => `${name}=${value}\n`).join('');

  it('lets the build go on when every required variable is set', () => {
    const run = check(GOOD);
    expect(run.err).toBe('');
    expect(run.out).toMatch(/Build check passed/);
    expect(run.status).toBe(0);
  });

  it.each(required)('stops the build when %s is missing, and names it', (name) => {
    const env = { ...GOOD };
    delete env[name];
    const run = check(env);
    expect(run.status).toBe(1);
    expect(run.err).toMatch(new RegExp(`1 required environment variable is missing or malformed.\\n  - ${name} must be .* it is not set`));
    expect(run.out).not.toMatch(/passed/);
  });

  it('stops the build on a malformed value', () => {
    const run = check({ NEXT_PUBLIC_GTM_ID: 'G-AB12CD34EF' });
    expect(run.status).toBe(1);
    expect(run.err).toContain('it is set to "G-AB12CD34EF"');
  });

  it.each(['.env.production', '.env.local', '.env'])('reads the values from %s in the folder it runs in, as next build does', (file) => {
    const run = check({}, { [file]: asFile(GOOD) });
    expect(run.err).toBe('');
    expect(run.status).toBe(0);
  });

  it('does not fill a variable that is set but empty from a file', () => {
    const run = check({ NEXT_PUBLIC_GTM_ID: '' }, { '.env.production': asFile(GOOD) });
    expect(run.status).toBe(1);
    expect(run.err).toContain('NEXT_PUBLIC_GTM_ID must be');
  });
});

describe('how the build is wired', () => {
  const pkg = JSON.parse(read('package.json')) as { scripts: Record<string, string> };

  it('runs the check before every build, through the prebuild step of npm run build', () => {
    expect(pkg.scripts.prebuild.split('&&').map((step) => step.trim())).toContain('node scripts/check-env.mjs');
    expect(pkg.scripts.build).toMatch(/^next build\b/);
  });

  // A host can wrap next.config.ts in a config it generates and merge a plain object only.
  // A config function is dropped there, with every redirect in the file.
  it('keeps next.config.ts a plain object export', () => {
    const config = read('next.config.ts');
    expect(config).toMatch(/^const nextConfig: NextConfig = \{$/m);
    expect(config.match(/^export default\b.*$/gm)).toEqual(['export default nextConfig;']);
    expect(config).not.toMatch(/process\.env/);
  });

  it('imports next.config.ts nowhere', () => {
    const importers = ['src', 'tests', 'scripts']
      .flatMap((dir) => walk(path.join(ROOT, dir)))
      .filter((file) => /(from|import|require\()\s*['"][^'"]*next\.config(\.[cm]?[jt]s)?['"]/.test(fs.readFileSync(file, 'utf8')))
      .map((file) => path.relative(ROOT, file));
    expect(importers).toEqual([]);
  });

  // A test file must never be able to stop a deploy: the production build type-checks the
  // site only, and the tests have a type check of their own (npm run typecheck).
  it('keeps the tests out of the type check of the production build', () => {
    expect((JSON.parse(read('tsconfig.json')) as { exclude: string[] }).exclude).toContain('tests');
    const tests = JSON.parse(read('tests/tsconfig.json')) as { extends: string; include: string[] };
    expect(tests.extends).toBe('../tsconfig.json');
    expect(tests.include).toEqual(expect.arrayContaining(['./**/*.ts', './**/*.tsx']));
    expect(pkg.scripts.typecheck).toContain('tsc --noEmit -p tests');
  });
});

describe('the list of variables', () => {
  const files = [...['src', 'scripts'].flatMap((dir) => walk(path.join(ROOT, dir))), path.join(ROOT, 'next.config.ts')];
  const readByCode = new Set(
    files.flatMap((file) =>
      fs
        .readFileSync(file, 'utf8')
        .split('\n')
        .filter((line) => !/^\s*(\/\/|\/\*|\*)/.test(line))
        .flatMap((line) => [...line.matchAll(/process\.env(?:\.([A-Za-z0-9_]+)|\[\s*['"]([^'"]+)['"]\s*\])/g)].map((m) => m[1] ?? m[2])),
    ),
  );

  it('holds every variable the code reads, as required or optional, and no other', () => {
    expect([...readByCode].sort()).toEqual([...required, ...Object.keys(OPTIONAL_ENV)].sort());
    expect(required.filter((name) => name in OPTIONAL_ENV)).toEqual([]);
  });

  it.each(required)('has %s in .env.example, without a value, and in the README', (name) => {
    expect(read('.env.example')).toMatch(new RegExp(`^${name}=$`, 'm'));
    expect(read('README.md')).toContain(`| \`${name}\` |`);
  });
});
