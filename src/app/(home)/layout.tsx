import { SiteFooter } from '@/components/site-footer';

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <>
      <main className="relative flex flex-1 flex-col">{children}</main>
      <SiteFooter />
    </>
  );
}
