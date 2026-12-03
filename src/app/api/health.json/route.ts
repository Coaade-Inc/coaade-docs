// Health file for docs.coaade.com/api/health.json, polled by status.coaade.com. The docs are a static
// export, so `next build` writes this once to out/api/health.json: `time` is the build time, and
// version and commit are the build's (npm sets npm_package_version for `npm run build`, and Amplify
// sets AWS_COMMIT_ID during its build). Either one missing reads "unknown".
//
// It lives at /api/health.json, not /api/health, for the same reason llms.txt keeps its extension:
// Amplify redirects a path without one to a trailing slash (/api/health/), and no file is there.

export const revalidate = false;

export function GET() {
  return Response.json({
    status: 'ok',
    service: 'coaade-docs',
    version: process.env.npm_package_version ?? 'unknown',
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
