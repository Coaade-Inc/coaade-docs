// Search index for docs.coaade.com/api/search.json. The docs are a static export, so `next build`
// writes the whole index once to out/api/search.json (fumadocs `staticGET`), and the search dialog
// (components/search.tsx) downloads it and searches in the browser.
//
// It lives at /api/search.json, not fumadocs' default /api/search, for the same reason llms.txt keeps
// its extension: Amplify redirects a path without one to a trailing slash (/api/search/), and no file
// is there, so search got a 404.

import { source } from '@/lib/source';
import { createFromSource } from 'fumadocs-core/search/server';

export const revalidate = false;

export const { staticGET: GET } = createFromSource(source, {
  // https://docs.orama.com/docs/orama-js/supported-languages
  language: 'english',
});
