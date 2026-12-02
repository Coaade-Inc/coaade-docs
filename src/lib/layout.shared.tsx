import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { gitConfig } from './shared';

/** Options for the docs layout. The logo, links and search live in the site navbar (site-navbar.tsx). */
export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: <span className="text-[13px] font-semibold text-[var(--v2-text)]">Documentation</span>,
      url: '/docs',
    },
    githubUrl: `https://github.com/${gitConfig.user}`,
    // The navbar has search on every screen size
    searchToggle: { enabled: false },
  };
}
