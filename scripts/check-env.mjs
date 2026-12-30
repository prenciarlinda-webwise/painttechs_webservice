// Stops a production build when a required environment variable is missing or malformed.
// Runs before every `npm run build` (the prebuild step in package.json), on the host and
// locally. The list of variables is src/lib/required-env.mjs.
//
// It is a script of its own and not code in next.config.ts for a reason: a host can wrap the
// Next config in one it generates and merge only a config exported as a plain object. A
// config function, which is how Next would hand over the build phase, is dropped there
// together with every redirect in the file.

import nextEnv from '@next/env';
import { assertRequiredEnv, REQUIRED_ENV } from '../src/lib/required-env.mjs';

// Reads the .env files `next build` itself reads (.env.production.local, .env.local,
// .env.production, .env), by the same rule: a variable that is already set in the
// environment, even to an empty value, is not replaced by a file.
nextEnv.loadEnvConfig(process.cwd(), false, { info() {}, error: console.error });

try {
  assertRequiredEnv(process.env);
} catch (error) {
  console.error(`\n${error instanceof Error ? error.message : String(error)}\n`);
  process.exit(1);
}
console.log(`Build check passed. Required environment variables set and well formed: ${REQUIRED_ENV.length}.`);
