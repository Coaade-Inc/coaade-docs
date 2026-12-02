import Link from 'next/link';
import type { Metadata } from 'next';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Bot,
  Braces,
  Cpu,
  Layers,
  Monitor,
  Rocket,
  ShieldCheck,
  SquareTerminal,
  Workflow,
} from 'lucide-react';
import { SearchButton } from '@/components/search-button';
import { CoaadeMark } from '@/components/logo';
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
    icon: Monitor,
    tag: 'Browser',
    description:
      'A full IDE in your browser with a real Linux terminal, live preview, Git, databases and one-click deploys.',
  },
  {
    title: 'Coaade Code & Copilot CTO',
    href: '/docs/cloud-ide/ai-chat',
    icon: Bot,
    tag: 'AI',
    description:
      'An AI engineer that writes, runs and ships your app, and an AI CTO that reviews it every day.',
  },
  {
    title: 'Coaade Bots',
    href: '/docs/bots',
    icon: Bot,
    tag: 'AI teammates',
    description:
      'Bots that work in your apps on schedules and messages, and ask before they change anything.',
  },
  {
    title: 'Desktop App',
    href: '/docs/desktop-app',
    icon: Layers,
    tag: 'macOS · Windows · Linux',
    description:
      'Coaade Manager: install and run local models, chat offline, manage extensions, API keys and licenses.',
  },
  {
    title: 'Coaade CLI',
    href: '/docs/cli',
    icon: SquareTerminal,
    tag: 'Terminal',
    description:
      'A coding agent for your terminal with plan and build modes, permissions, checkpoints, MCP and VS Code context.',
  },
  {
    title: 'StrataFlow',
    href: '/docs/strataflow',
    icon: Cpu,
    tag: 'Source-available',
    description:
      'A local inference engine that streams Mixture-of-Experts weights from disk, so big models run in bounded RAM.',
  },
  {
    title: 'Cloud API',
    href: '/docs/api',
    icon: Braces,
    tag: 'REST',
    description:
      'Authenticate, manage accounts, subscriptions, API keys and usage through the api.coaade.com REST API.',
  },
];

const guides = [
  { title: 'Build and deploy your first app', href: '/docs/get-started/quickstart' },
  { title: 'Work with the AI: modes, @mentions and slash commands', href: '/docs/cloud-ide/ai-chat' },
  { title: 'Set up Copilot CTO on a project', href: '/docs/cloud-ide/copilot-cto' },
  { title: 'Deploy to *.coaade.app or your own domain', href: '/docs/cloud-ide/deploy' },
  { title: 'Install the CLI and sign in', href: '/docs/cli/installation' },
  { title: 'Run a model bigger than your RAM', href: '/docs/strataflow/quickstart' },
  { title: 'Compare plans and limits', href: '/docs/get-started/plans-and-limits' },
  { title: 'Authenticate against the Cloud API', href: '/docs/api/authentication' },
  { title: 'Connect ChatGPT, Claude or Cursor over MCP', href: '/docs/cloud-ide/connect-your-ai' },
  { title: 'Pen test your own live site with AI', href: '/docs/cloud-ide/security' },
];

const principles = [
  {
    icon: ShieldCheck,
    title: 'Private by design',
    text: 'Local models run on your hardware. Cloud features use short-lived, scoped credentials.',
  },
  {
    icon: Workflow,
    title: 'You stay in control',
    text: 'Approve each AI change, or let it run autonomously. Every AI change can be undone.',
  },
  {
    icon: Rocket,
    title: 'From idea to production',
    text: 'Code, test, store data and deploy without leaving one tool.',
  },
];

export default function HomePage() {
  return (
    <main className="relative flex flex-1 flex-col">
      <div className="coaade-grid pointer-events-none absolute inset-x-0 top-0 h-[560px]" aria-hidden />

      {/* Hero */}
      <section className="relative mx-auto flex w-full max-w-6xl flex-col items-center px-6 pb-16 pt-20 text-center md:pt-28">
        <span className="coaade-eyebrow mb-5 inline-flex items-center gap-2 rounded-full border border-fd-border bg-fd-card px-3 py-1">
          <CoaadeMark className="size-3.5 text-fd-primary" />
          Coaade documentation
        </span>
        <h1 className="max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight md:text-6xl">
          Build with specialized, <span className="whitespace-nowrap text-fd-primary">local-first</span> AI
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-fd-muted-foreground md:text-lg">
          Guides, references and examples for every Coaade product, from your first Cloud IDE project to
          running trillion-parameter models on your own machine.
        </p>
        <div className="mt-9 flex w-full justify-center">
          <SearchButton />
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/docs"
            className="inline-flex items-center gap-2 rounded-lg bg-fd-foreground px-4 py-2.5 text-sm font-medium text-fd-background transition-opacity hover:opacity-90"
          >
            Read the docs <ArrowRight className="size-4" />
          </Link>
          <Link
            href="/docs/get-started/quickstart"
            className="inline-flex items-center gap-2 rounded-lg border border-fd-border bg-fd-card px-4 py-2.5 text-sm font-medium transition-colors hover:bg-fd-accent"
          >
            Quickstart
          </Link>
          <a
            href={links.ide}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2.5 text-sm font-medium text-fd-muted-foreground transition-colors hover:text-fd-foreground"
          >
            Open Cloud IDE <ArrowUpRight className="size-4" />
          </a>
        </div>
      </section>

      {/* Products */}
      <section className="relative mx-auto w-full max-w-6xl px-6 pb-20">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="coaade-eyebrow mb-2">Products</p>
            <h2 className="text-2xl font-bold md:text-3xl">Choose where to start</h2>
          </div>
          <Link
            href="/docs/get-started/products"
            className="hidden items-center gap-1 text-sm text-fd-muted-foreground hover:text-fd-foreground sm:inline-flex"
          >
            How the products fit together <ArrowRight className="size-3.5" />
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <Link
              key={p.title}
              href={p.href}
              className="group relative flex flex-col rounded-2xl border border-fd-border bg-fd-card p-6 transition-all hover:-translate-y-0.5 hover:border-fd-primary/40 hover:shadow-lg hover:shadow-fd-primary/5"
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="flex size-10 items-center justify-center rounded-xl border border-fd-border bg-fd-background text-fd-primary">
                  <p.icon className="size-5" />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-fd-muted-foreground">
                  {p.tag}
                </span>
              </div>
              <h3 className="mb-2 text-lg font-semibold">{p.title}</h3>
              <p className="text-sm leading-relaxed text-fd-muted-foreground">{p.description}</p>
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-fd-primary">
                Explore <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Popular guides + principles */}
      <section className="border-y border-fd-border bg-fd-card/60">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-16 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="coaade-eyebrow mb-2">Popular guides</p>
            <h2 className="mb-6 text-2xl font-bold">Get things done</h2>
            <ul className="grid gap-px overflow-hidden rounded-xl border border-fd-border bg-fd-border sm:grid-cols-2">
              {guides.map((g) => (
                <li key={g.href}>
                  <Link
                    href={g.href}
                    className="group flex h-full items-center justify-between gap-3 bg-fd-background px-4 py-3.5 text-sm transition-colors hover:bg-fd-accent"
                  >
                    <span className="flex items-center gap-2.5">
                      <BookOpen className="size-4 shrink-0 text-fd-muted-foreground" />
                      {g.title}
                    </span>
                    <ArrowRight className="size-3.5 shrink-0 text-fd-muted-foreground transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="coaade-eyebrow mb-2">Principles</p>
            <h2 className="mb-6 text-2xl font-bold">How Coaade works</h2>
            <div className="space-y-5">
              {principles.map((p) => (
                <div key={p.title} className="flex gap-4">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-fd-border bg-fd-background text-fd-primary">
                    <p.icon className="size-4" />
                  </span>
                  <div>
                    <h3 className="font-semibold">{p.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-fd-muted-foreground">{p.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* API callout */}
      <section className="mx-auto w-full max-w-6xl px-6 py-20">
        <div className="grid items-center gap-10 overflow-hidden rounded-2xl border border-fd-border bg-fd-card p-8 md:grid-cols-2 md:p-12">
          <div>
            <p className="coaade-eyebrow mb-2">For developers</p>
            <h2 className="text-2xl font-bold md:text-3xl">Integrate with the Coaade Cloud API</h2>
            <p className="mt-4 leading-relaxed text-fd-muted-foreground">
              Sign users in, read their plan, create API keys and report usage over a plain JSON REST API with
              bearer-token authentication.
            </p>
            <Link
              href="/docs/api"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-fd-primary px-4 py-2.5 text-sm font-medium text-fd-primary-foreground transition-opacity hover:opacity-90"
            >
              API reference <ArrowRight className="size-4" />
            </Link>
          </div>
          <pre className="overflow-x-auto rounded-xl border border-fd-border bg-fd-background p-5 font-mono text-[12.5px] leading-relaxed">
            <code>
              <span className="text-fd-muted-foreground"># Sign in and get an access token</span>
              {'\n'}curl -X POST https://api.coaade.com/v1/auth/sign-in \{'\n'}
              {'  '}-H <span className="text-fd-primary">&quot;Content-Type: application/json&quot;</span> \{'\n'}
              {'  '}-d <span className="text-fd-primary">&apos;{'{'}&quot;email&quot;:&quot;you@example.com&quot;,&quot;password&quot;:&quot;…&quot;{'}'}&apos;</span>
              {'\n\n'}
              <span className="text-fd-muted-foreground"># Call an authenticated endpoint</span>
              {'\n'}curl https://api.coaade.com/v1/subscription \{'\n'}
              {'  '}-H <span className="text-fd-primary">&quot;Authorization: Bearer $ACCESS_TOKEN&quot;</span>
            </code>
          </pre>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-fd-border">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <div className="flex items-center gap-1">
              <CoaadeMark className="size-6 text-fd-primary" />
              <span className="font-bold">coaade</span>
            </div>
            <p className="mt-3 text-sm text-fd-muted-foreground">
              Specialized, local-first AI. Smarter, not bigger.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 text-sm sm:grid-cols-3">
            <div>
              <p className="mb-3 font-semibold">Docs</p>
              <ul className="space-y-2 text-fd-muted-foreground">
                <li><Link className="hover:text-fd-foreground" href="/docs/get-started/quickstart">Quickstart</Link></li>
                <li><Link className="hover:text-fd-foreground" href="/docs/cloud-ide">Cloud IDE</Link></li>
                <li><Link className="hover:text-fd-foreground" href="/docs/cli">CLI</Link></li>
                <li><Link className="hover:text-fd-foreground" href="/docs/api">API reference</Link></li>
              </ul>
            </div>
            <div>
              <p className="mb-3 font-semibold">Product</p>
              <ul className="space-y-2 text-fd-muted-foreground">
                <li><a className="hover:text-fd-foreground" href={links.ide}>Open Cloud IDE</a></li>
                <li><a className="hover:text-fd-foreground" href={links.pricing}>Pricing</a></li>
                <li><a className="hover:text-fd-foreground" href={links.website}>coaade.com</a></li>
              </ul>
            </div>
            <div>
              <p className="mb-3 font-semibold">Company</p>
              <ul className="space-y-2 text-fd-muted-foreground">
                <li><a className="hover:text-fd-foreground" href={links.contact}>Contact</a></li>
                <li><a className="hover:text-fd-foreground" href={links.github}>GitHub</a></li>
                <li><a className="hover:text-fd-foreground" href={links.x}>X (Twitter)</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="border-t border-fd-border">
          <p className="mx-auto w-full max-w-6xl px-6 py-5 text-xs text-fd-muted-foreground">
            © {new Date().getFullYear()} Coaade Inc. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
