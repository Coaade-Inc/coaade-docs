import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { CoaadeLogo } from '@/components/logo';
import { gitConfig, links } from './shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: <CoaadeLogo />,
      url: '/',
    },
    githubUrl: `https://github.com/${gitConfig.user}`,
    links: [
      { text: 'Documentation', url: '/docs', active: 'nested-url' },
      { text: 'API Reference', url: '/docs/api', active: 'nested-url' },
      { text: 'Cloud IDE', url: links.ide, external: true },
      { text: 'coaade.com', url: links.website, external: true },
    ],
  };
}
