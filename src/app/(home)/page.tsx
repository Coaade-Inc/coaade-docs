import Link from 'next/link';
import type { Metadata } from 'next';
import { SearchButton } from '@/components/search-button';
import { links } from '@/lib/shared';

export const metadata: Metadata = {
  title: { absolute: 'Coaade Docs: Guides and reference for every Coaade product' },
  description:
    'Learn to build with Coaade Cloud IDE and Coaade Code, run models locally with the Desktop App, CLI and StrataFlow, and integrate with the Coaade Cloud API.',
};

const products = [
  {
    title: 'Cloud IDE',
    href: '/docs/cloud-ide',
    tag: 'browser',
    description: 'A full IDE in your browser with a real Linux terminal, live preview, Git, databases and one-click deploys.',
  },
  {
    title: 'Coaade Code & Copilot CTO',
    href: '/docs/cloud-ide/ai-chat',
    tag: 'ai',
    description: 'An AI engineer that writes, runs and ships your app, and an AI CTO that reviews it every day.',
  },
  {
    title: 'Coaade MCP',
    href: '/docs/cloud-ide/connect-your-ai',
    tag: 'mcp',
    description: 'Let ChatGPT, Claude, Claude Code, Kiro, Cursor or VS Code build, deploy and test your Coaade projects.',
  },
  {
    title: 'Coaade Bots',
    href: '/docs/bots',
    tag: 'AI teammates',
    description:
      'Bots that work in your apps on schedules and messages, and ask before they change anything.',
  },
  {
    title: 'Desktop App',
    href: '/docs/desktop-app',
    tag: 'desktop',
    description: 'Coaade Manager: install and run local models, chat offline, manage extensions, API keys and licenses.',
  },
  {
    title: 'Coaade CLI',
    href: '/docs/cli',
    tag: 'terminal',
    description: 'A coding agent for your terminal with plan and build modes, permissions, checkpoints, MCP and VS Code context.',
  },
  {
    title: 'StrataFlow',
    href: '/docs/strataflow',
    tag: 'engine',
    description: 'A local inference engine that streams Mixture-of-Experts weights from disk, so big models run in bounded RAM.',
  },
];

const guides = [
  { title: 'Build and deploy your first app', href: '/docs/get-started/quickstart' },
  { title: 'Work with the AI: modes, @mentions and slash commands', href: '/docs/cloud-ide/ai-chat' },
  { title: 'Connect ChatGPT, Claude or Cursor over MCP', href: '/docs/cloud-ide/connect-your-ai' },
  { title: 'Deploy to *.coaade.app or your own domain', href: '/docs/cloud-ide/deploy' },
  { title: 'Pen test your own live site with AI', href: '/docs/cloud-ide/security' },
  { title: 'Install the CLI and sign in', href: '/docs/cli/installation' },
  { title: 'Run a model bigger than your RAM', href: '/docs/strataflow/quickstart' },
  { title: 'Compare plans and limits', href: '/docs/get-started/plans-and-limits' },
];

const principles = [
  { label: 'Private by design', value: 'Local models run on your hardware. Cloud features use short-lived, scoped credentials.' },
  { label: 'You stay in control', value: 'Approve each AI change, or let it work on its own. Every AI change can be undone.' },
  { label: 'Idea to production', value: 'Code, test, store data and deploy without leaving one tool.' },
];

export default function HomePage() {
  return (
    <>
      {/* Hero, laid out like coaade.com's */}
      <section className="px-6 pb-20 pt-32 lg:px-16 lg:pt-40 xl:px-24">
        <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <span className="v2-tag mb-5">documentation</span>
            <h1 className="text-[34px] font-bold leading-[1.1] tracking-tight md:text-[46px]">
              Build with Coaade
              <br />
              Specialized AI That Runs Offline, on Your Device
            </h1>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[var(--v2-text-muted)]">
              Guides, references and examples for every Coaade product, from your first Cloud IDE project to running
              trillion-parameter models on your own machine.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/docs/get-started/quickstart" className="v2-btn">
                Start the Quickstart &rarr;
              </Link>
              <Link href="/docs" className="v2-btn-outline">
                Browse the Docs
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-4 gap-y-2">
              {['Cloud IDE', 'Coaade MCP', 'CLI', 'StrataFlow', 'Cloud API'].map((t) => (
                <span key={t} className="border-b border-[var(--v2-border-light)] pb-0.5 text-[13px] text-[var(--v2-text-dim)]">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="v2-card p-6 md:p-8">
            <p className="mb-3 text-[11px] uppercase tracking-wider text-[var(--v2-text-dim)]">Find anything</p>
            <SearchButton />
            <p className="mb-3 mt-7 text-[11px] uppercase tracking-wider text-[var(--v2-text-dim)]">Popular</p>
            <ul className="space-y-2.5">
              {guides.slice(0, 5).map((g) => (
                <li key={g.href}>
                  <Link
                    href={g.href}
                    className="group flex items-center gap-2.5 text-[14px] text-[var(--v2-text-muted)] transition-colors hover:text-[var(--v2-text)]"
                  >
                    <span className="v2-dot" />
                    <span className="border-b border-transparent group-hover:border-[var(--v2-text)]">{g.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div className="v2-section-divider" />

      {/* Products */}
      <section className="px-6 py-24 lg:px-16 xl:px-24">
        <div className="mx-auto max-w-6xl">
          <span className="v2-tag mb-4">products</span>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="mb-3 text-[22px] font-bold tracking-tight md:text-[30px]">Choose where to start</h2>
              <p className="max-w-2xl text-[14px] leading-relaxed text-[var(--v2-text-muted)] md:text-[15px]">
                One Coaade account works across every product. Pick the one you use, or see how they fit together.
              </p>
            </div>
            <Link href="/docs/get-started/products" className="v2-btn-outline">
              How the products fit together
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <Link key={p.title} href={p.href} className="v2-card group flex flex-col p-6">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-[16px] font-bold text-[var(--v2-text)]">{p.title}</h3>
                  <span className="font-pixel text-[8px] uppercase tracking-wider text-[var(--v2-text-dim)]">{p.tag}</span>
                </div>
                <p className="text-[13px] leading-relaxed text-[var(--v2-text-muted)]">{p.description}</p>
                <span className="mt-5 text-[13px] font-medium text-[var(--v2-text)]">
                  Read the docs <span className="inline-block transition-transform group-hover:translate-x-0.5">&rarr;</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="v2-section-divider" />

      {/* Guides and principles */}
      <section className="px-6 py-24 lg:px-16 xl:px-24">
        <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <span className="v2-tag mb-4">guides</span>
            <h2 className="mb-8 text-[22px] font-bold tracking-tight md:text-[30px]">Get things done</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {guides.map((g) => (
                <Link
                  key={g.href}
                  href={g.href}
                  className="v2-card group flex items-center justify-between gap-3 px-4 py-3.5"
                >
                  <span className="text-[13px] text-[var(--v2-text-muted)] group-hover:text-[var(--v2-text)]">{g.title}</span>
                  <span className="text-[13px] text-[var(--v2-text-dim)] transition-transform group-hover:translate-x-0.5">
                    &rarr;
                  </span>
                </Link>
              ))}
            </div>
          </div>
          <div>
            <span className="v2-tag mb-4">principles</span>
            <h2 className="mb-8 text-[22px] font-bold tracking-tight md:text-[30px]">How Coaade works</h2>
            <div className="space-y-6">
              {principles.map((p, i) => (
                <div key={p.label}>
                  <p className="font-pixel text-[10px] text-[var(--v2-text-dim)]">0{i + 1}</p>
                  <h3 className="mb-1.5 mt-2 text-[16px] font-bold text-[var(--v2-text)]">{p.label}</h3>
                  <p className="text-[13px] leading-relaxed text-[var(--v2-text-muted)]">{p.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="v2-section-divider" />

      {/* API */}
      <section className="px-6 py-24 lg:px-16 xl:px-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
          <div>
            <span className="v2-tag mb-4">for developers</span>
            <h2 className="mb-3 text-[22px] font-bold tracking-tight md:text-[30px]">Integrate with the Coaade Cloud API</h2>
            <p className="text-[14px] leading-relaxed text-[var(--v2-text-muted)] md:text-[15px]">
              Sign users in, read their plan, create API keys and report usage over a plain JSON REST API with bearer-token
              authentication.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/docs/api" className="v2-btn">
                API Reference &rarr;
              </Link>
              <Link href="/docs/api/mcp-server" className="v2-btn-outline">
                MCP server
              </Link>
            </div>
          </div>
          <div className="v2-card overflow-x-auto p-5">
            <pre className="font-mono text-[12px] leading-relaxed text-[var(--v2-text)]">
              <code>
                <span className="text-[var(--v2-text-dim)]"># Sign in and get an access token</span>
                {'\n'}curl -X POST https://api.coaade.com/v1/auth/sign-in \{'\n'}
                {'  '}-H &quot;Content-Type: application/json&quot; \{'\n'}
                {'  '}-d &apos;{'{'}&quot;email&quot;:&quot;you@example.com&quot;,&quot;password&quot;:&quot;…&quot;{'}'}&apos;
                {'\n\n'}
                <span className="text-[var(--v2-text-dim)]"># Call an authenticated endpoint</span>
                {'\n'}curl https://api.coaade.com/v1/subscription \{'\n'}
                {'  '}-H &quot;Authorization: Bearer $ACCESS_TOKEN&quot;
              </code>
            </pre>
          </div>
        </div>
      </section>

      <div className="v2-section-divider" />

      {/* CTA, as at the bottom of coaade.com pages */}
      <section className="px-6 py-24 text-center lg:px-16 xl:px-24">
        <div className="mx-auto max-w-2xl">
          <h2 className="mb-4 text-[24px] font-bold tracking-tight md:text-[34px]">Ready to build?</h2>
          <p className="mb-8 text-[15px] leading-relaxed text-[var(--v2-text-muted)]">
            Start free in your browser. No install, no credit card.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a href={links.ide} className="v2-btn">
              Open Cloud IDE &rarr;
            </a>
            <a href={`${links.website}/pricing`} className="v2-btn-outline">
              See Pricing
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
