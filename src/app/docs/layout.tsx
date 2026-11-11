import { source } from '@/lib/source';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { baseOptions } from '@/lib/layout.shared';

export default function Layout({ children }: LayoutProps<'/docs'>) {
  const { links, ...base } = baseOptions();
  return (
    <DocsLayout
      tree={source.getPageTree()}
      {...base}
      // In the docs the product switcher replaces the top links; keep only the external ones
      links={links?.filter((l) => 'external' in l && l.external)}
    >
      {children}
    </DocsLayout>
  );
}
