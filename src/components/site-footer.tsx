import Link from 'next/link';
import { CoaadeMark } from '@/components/logo';
import { links } from '@/lib/shared';

const site = links.website;

const footerLinks: Record<string, { name: string; href: string }[]> = {
  Docs: [
    { name: 'Quickstart', href: '/docs/get-started/quickstart' },
    { name: 'Cloud IDE', href: '/docs/cloud-ide' },
    { name: 'Coaade MCP', href: '/docs/cloud-ide/connect-your-ai' },
    { name: 'CLI', href: '/docs/cli' },
    { name: 'API Reference', href: '/docs/api' },
  ],
  Product: [
    { name: 'Features', href: `${site}/features` },
    { name: 'Download', href: `${site}/download` },
    { name: 'Pricing', href: `${site}/pricing` },
    { name: 'Products', href: `${site}/products` },
  ],
  Company: [
    { name: 'About', href: `${site}/about` },
    { name: 'Blog', href: `${site}/blog` },
    { name: 'Careers', href: `${site}/careers` },
    { name: 'Contact', href: `${site}/contact` },
  ],
};

const socialLinks = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/coaade/' },
  { name: 'X', href: 'https://x.com/CoaadeInc' },
  { name: 'Instagram', href: 'https://www.instagram.com/coaade.inc' },
  { name: 'GitHub', href: 'https://github.com/Coaade-Inc' },
];

/** Site footer, matching coaade.com's (V2Footer) */
export function SiteFooter() {
  return (
    <footer className="relative border-t border-[var(--v2-border)] pb-8 pt-16">
      <div className="mx-auto w-full px-6 lg:px-16 xl:px-24">
        <div className="mb-12 grid grid-cols-2 gap-8 md:grid-cols-5">
          <div className="col-span-2">
            <Link href="/" className="mb-3 flex items-center gap-1.5">
              <CoaadeMark className="h-7 w-7 text-[#7C3AED]" />
              <span className="text-[15px] font-bold text-[var(--v2-text)]">coaade</span>
            </Link>
            <p className="mb-4 max-w-[220px] text-[14px] leading-relaxed text-[var(--v2-text-dim)]">
              Specialized, offline-capable, on-device AI. Your data stays yours. Always.
            </p>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-b border-transparent text-[13px] text-[var(--v2-text-dim)] transition-colors duration-150 hover:border-[var(--v2-text)] hover:text-[var(--v2-text)]"
                >
                  {s.name}
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, items]) => (
            <div key={category}>
              <h4 className="mb-3 text-[13px] font-semibold uppercase tracking-wider text-[var(--v2-text)]">{category}</h4>
              <ul className="space-y-2">
                {items.map((l) => (
                  <li key={l.name}>
                    <Link
                      href={l.href}
                      className="text-[14px] text-[var(--v2-text-dim)] transition-colors duration-150 hover:text-[var(--v2-text)]"
                    >
                      {l.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-[var(--v2-border)] pt-6 md:flex-row">
          <p className="text-[13px] text-[var(--v2-text-dim)]">
            &copy; {new Date().getFullYear()} Coaade Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--v2-text)]" />
            <span className="text-[13px] text-[var(--v2-text-dim)]">Systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
