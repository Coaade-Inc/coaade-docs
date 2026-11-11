import { createGetUrl } from 'fumadocs-core/source';

export const appName = 'Coaade Docs';
export const siteUrl = 'https://docs.coaade.com';
export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';
export const docsContentRoute = '/llms.mdx/docs';

/** External Coaade properties linked from the docs */
export const links = {
  website: 'https://www.coaade.com',
  ide: 'https://ide.coaade.com',
  pricing: 'https://www.coaade.com/pricing',
  signup: 'https://www.coaade.com/signup',
  contact: 'https://www.coaade.com/contact',
  github: 'https://github.com/Coaade-Inc',
  strataflowRepo: 'https://github.com/Coaade-Inc/strataflow',
  x: 'https://x.com/CoaadeInc',
  linkedin: 'https://www.linkedin.com/company/coaade/',
  email: 'contact@coaade.com',
};

/** Where the docs source lives, for "Edit on GitHub" links */
export const gitConfig = {
  user: 'Coaade-Inc',
  repo: 'coaade-docs',
  branch: 'main',
};

const getContentUrl = createGetUrl(docsContentRoute);

export function getPageMarkdownUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'content.md'];

  return { segments, url: getContentUrl(segments, page.locale) };
}

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.png'];

  return { segments, url: getImageUrl(segments, page.locale) };
}
