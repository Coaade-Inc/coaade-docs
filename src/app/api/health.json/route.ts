// Health file for docs.coaade.com/api/health.json, polled by status.coaade.com. The docs are a static
// export, so `next build` writes this once to out/api/health.json: `time` is the build time, version
// is this app's package.json version, and commit is the build's (Amplify sets AWS_COMMIT_ID during
// its build; if it is missing, commit reads "unknown").
//
// It lives at /api/health.json, not /api/health, for the same reason llms.txt keeps its extension:
// Amplify redirects a path without one to a trailing slash (/api/health/), and no file is there.

import pkg from '../../../../package.json' with { type: 'json' };

export const revalidate = false;

export function GET() {
  return Response.json({
    status: 'ok',
    service: 'coaade-docs',
    version: pkg.version,
    commit:
      process.env.AWS_COMMIT_ID ??
      process.env.VERCEL_GIT_COMMIT_SHA ??
      process.env.COMMIT_SHA ??
      process.env.GIT_COMMIT_SHA ??
      process.env.GIT_COMMIT ??
      'unknown',
    time: new Date().toISOString(),
  });
}
