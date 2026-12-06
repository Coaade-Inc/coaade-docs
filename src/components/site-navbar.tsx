'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useSearchContext } from 'fumadocs-ui/contexts/search';
import { CoaadeMark } from '@/components/logo';
import { links } from '@/lib/shared';

/** The products menu, as on coaade.com, pointing at each product's docs */
const productLinks = [
  { name: 'Cloud IDE', href: '/docs/cloud-ide', desc: 'Build, run and ship with AI' },
  { name: 'Coaade MCP', href: '/docs/cloud-ide/connect-your-ai', desc: 'Bring your own AI to Coaade' },
  { name: 'Desktop App', href: '/docs/desktop-app', desc: 'Model manager, chat & CLI hub' },
  { name: 'Coaade CLI', href: '/docs/cli', desc: 'Terminal AI tools' },
  { name: 'StrataFlow', href: '/docs/strataflow', desc: 'Run very large MoE models on CPU' },
  { name: 'AI Models', href: '/docs/models', desc: 'Coaade Code and Coaade Mind' },
];

const navLinks = [
  { name: 'Get Started', href: '/docs/get-started' },
  { name: 'API Reference', href: '/docs/api' },
  { name: 'Pricing', href: `${links.website}/pricing` },
  { name: 'Blog', href: `${links.website}/blog` },
];

function isActive(pathname: string, href: string) {
  return href.startsWith('/') && (pathname === href || pathname.startsWith(`${href}/`));
}

/** Top navigation bar, matching coaade.com's (V2Navbar): fixed, 56px, cream with a blur once scrolled */
export function SiteNavbar() {
  const pathname = usePathname();
  const { setOpenSearch } = useSearchContext();
  const [scrolled, setScrolled] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const inDocs = pathname.startsWith('/docs');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <nav
        className={`coaade-navbar fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled || inDocs || mobileOpen
            ? 'border-b border-[var(--v2-border)] bg-[color-mix(in_oklab,var(--v2-bg)_90%,transparent)] backdrop-blur-sm'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        {/* On docs pages the logo lines up with the sidebar; elsewhere the padding matches coaade.com */}
        <div className={`mx-auto w-full ${inDocs ? 'px-4 lg:px-[15px]' : 'px-6 lg:px-16 xl:px-24'}`}>
          <div className="flex h-14 items-center justify-between gap-4">
            <Link href="/" className="flex shrink-0 items-center gap-1.5" aria-label="Coaade Docs home">
              <CoaadeMark className="h-8 w-8 text-[#7C3AED]" />
              <span className="text-[18px] font-bold tracking-tight text-[var(--v2-text)]">coaade</span>
              <span className="v2-tag ml-1.5">docs</span>
            </Link>

            <div className="hidden items-center gap-1 lg:flex">
              <div
                className="relative"
                onMouseEnter={() => setProductsOpen(true)}
                onMouseLeave={() => setProductsOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setProductsOpen((o) => !o)}
                  aria-expanded={productsOpen}
                  className="flex items-center gap-1 px-3 py-1.5 text-[15px] text-[var(--v2-text-muted)] transition-colors duration-150 hover:text-[var(--v2-text)]"
                >
                  Products
                  <svg
                    className={`h-3 w-3 transition-transform duration-200 ${productsOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                    aria-hidden
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {productsOpen && (
                  <div className="absolute left-0 top-full w-64 pt-1">
                    <div className="overflow-hidden rounded-xl border border-[var(--v2-border)] bg-[var(--v2-card)] shadow-lg">
                      <div className="p-2">
                        {productLinks.map((p) => (
                          <Link
                            key={p.name}
                            href={p.href}
                            onClick={() => setProductsOpen(false)}
                            className="block rounded-lg px-3 py-2.5 transition-colors hover:bg-[var(--v2-card-hover)]"
                          >
                            <span className="text-[13px] font-medium text-[var(--v2-text)]">{p.name}</span>
                            <span className="mt-0.5 block text-[11px] text-[var(--v2-text-dim)]">{p.desc}</span>
                          </Link>
                        ))}
                      </div>
                      <div className="border-t border-[var(--v2-border)] p-2">
                        <Link
                          href="/docs"
                          onClick={() => setProductsOpen(false)}
                          className="block rounded-lg px-3 py-2 text-[12px] text-[var(--v2-text-muted)] transition-colors hover:bg-[var(--v2-card-hover)]"
                        >
                          All documentation &rarr;
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {navLinks.map((l) => (
                <Link
                  key={l.name}
                  href={l.href}
                  className={`px-3 py-1.5 text-[15px] transition-colors duration-150 hover:text-[var(--v2-text)] ${
                    isActive(pathname, l.href) ? 'text-[var(--v2-text)]' : 'text-[var(--v2-text-muted)]'
                  }`}
                >
                  {l.name}
                </Link>
              ))}

              <button
                type="button"
                onClick={() => setOpenSearch(true)}
                className="ml-3 flex h-9 w-52 items-center gap-2 rounded-lg border border-[var(--v2-border)] bg-[var(--v2-card)] px-3 text-left text-[13px] text-[var(--v2-text-dim)] transition-colors hover:border-[var(--v2-border-light)] hover:text-[var(--v2-text-muted)]"
              >
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
                  <circle cx="11" cy="11" r="7" />
                  <path strokeLinecap="round" d="m20 20-3.5-3.5" />
                </svg>
                <span className="flex-1">Search docs</span>
                <kbd className="font-sans text-[11px]">Ctrl K</kbd>
              </button>
              <a
                href={`${links.website}/signin`}
                className="ml-2 px-3 py-1.5 text-[13px] text-[var(--v2-text-muted)] transition-colors duration-150 hover:text-[var(--v2-text)]"
              >
                Sign In
              </a>
              <a href={links.ide} className="v2-btn ml-1">
                Try Coaade
              </a>
            </div>

            <div className="flex items-center gap-1 lg:hidden">
              <button
                type="button"
                onClick={() => setOpenSearch(true)}
                aria-label="Search docs"
                className="p-2 text-[var(--v2-text-muted)] hover:text-[var(--v2-text)]"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
                  <circle cx="11" cy="11" r="7" />
                  <path strokeLinecap="round" d="m20 20-3.5-3.5" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => setMobileOpen((o) => !o)}
                aria-label="Toggle menu"
                aria-expanded={mobileOpen}
                className="p-1"
              >
                <span className="font-pixel text-[9px] text-[var(--v2-text)]">{mobileOpen ? '[X]' : '[=]'}</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 overflow-y-auto bg-[var(--v2-bg)] pt-14 lg:hidden">
          <div className="flex min-h-full flex-col items-center justify-center gap-4 py-10">
            {[...productLinks, ...navLinks].map((l) => (
              <Link
                key={l.name}
                href={l.href}
                onClick={() => setMobileOpen(false)}
                className="text-[14px] font-medium text-[var(--v2-text)] transition-all hover:line-through"
              >
                {l.name}
              </Link>
            ))}
            <a href={links.ide} className="v2-btn mt-2">
              Try Coaade
            </a>
            <a href={`${links.website}/signin`} className="text-[14px] font-medium text-[var(--v2-text-muted)]">
              Sign In
            </a>
          </div>
        </div>
      )}
    </>
  );
}
