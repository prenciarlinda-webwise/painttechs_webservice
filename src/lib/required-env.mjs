// The environment variables a production build cannot do without, checked in one place by
// scripts/check-env.mjs, which runs before every `npm run build`. A missing or malformed one
// ships a site that looks fine and is broken where nobody is looking, so the build stops
// instead. It names every variable that is wrong, not only the first.
//
// A variable the code reads must be in one of the two lists below; tests/required-env.test.ts
// fails when a new one is read and not classified.

import { isValidGtmId } from './gtm-id.mjs';

/**
 * @typedef {object} RequiredVar
 * @property {string} name
 * @property {(value: unknown) => boolean} isValid
 * @property {string} expected What a good value looks like, for the error message.
 * @property {string} why What breaks without it, for the error message.
 */

/** @type {RequiredVar[]} */
export const REQUIRED_ENV = [
  {
    name: 'NEXT_PUBLIC_GTM_ID',
    isValid: isValidGtmId,
    expected: 'a Google Tag Manager container ID (GTM- followed by capital letters and digits)',
    why: 'a site built without it has no tracking',
  },
];

// Read by the code but safe to leave unset. Each one says why. There is none today.
/** @type {Record<string, string>} */
export const OPTIONAL_ENV = {};

/**
 * @param {Record<string, string | undefined>} env
 * @param {RequiredVar[]} [required]
 * @returns {string[]} One line per required variable that is missing or malformed.
 */
export function envProblems(env, required = REQUIRED_ENV) {
  return required
    .filter((v) => !v.isValid(env[v.name]))
    .map((v) => {
      const value = env[v.name];
      const got = value === undefined || value === '' ? 'it is not set' : `it is set to "${String(value)}"`;
      return `${v.name} must be ${v.expected}, but ${got} (${v.why})`;
    });
}

/**
 * Throws when any required variable is missing or malformed.
 * @param {Record<string, string | undefined>} env
 * @param {RequiredVar[]} [required]
 */
export function assertRequiredEnv(env, required = REQUIRED_ENV) {
  const problems = envProblems(env, required);
  if (problems.length === 0) return;
  throw new Error(
    `The production build stops here: ${problems.length} required environment variable${problems.length === 1 ? ' is' : 's are'} missing or malformed.\n` +
      problems.map((p) => `  - ${p}`).join('\n') +
      '\nSet them where the site is built: under Environment variables in the hosting panel, or in .env.local for a local build.',
  );
}
