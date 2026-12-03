# Coaade Docs

The public documentation site for Coaade, served at **docs.coaade.com**. It covers the Cloud IDE, Coaade Code and Copilot CTO, the Desktop App (Coaade Manager), the CLI, StrataFlow, the models and the Coaade Cloud API.

Built with [Next.js 16](https://nextjs.org) and [Fumadocs](https://fumadocs.dev), styled with the coaade.com design (Satoshi, cream v2 palette, Coaade purple). The build is a static export: no server and no secrets.

## Development

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run build      # static site in out/
npm start          # serve out/ locally
```

## Writing docs

Pages are MDX files in `content/docs/`. Each top-level folder is a product tab in the sidebar:

| Folder | Section |
| --- | --- |
| `get-started/` | Introduction, quickstart, accounts, plans, privacy, FAQ |
| `cloud-ide/` | Cloud IDE, AI Chat, Copilot CTO, App Test, deploys, databases |
| `desktop-app/` | Coaade Manager and its local HTTP API |
| `cli/` | The Coaade CLI |
| `strataflow/` | StrataFlow engine, tools and C API |
| `models/` | Coaade Code and Coaade Mind |
| `api/` | Coaade Cloud API reference |

- Page order and section headings live in each folder's `meta.json`.
- Every page needs `title` and `description` frontmatter.
- Components available in MDX without imports: `Callout`, `Cards`/`Card`, `Tabs`/`Tab`, `Steps`/`Step`, `Accordions`/`Accordion`, `TypeTable`, `Files`/`Folder`/`File`, and `Endpoint` for API endpoints (`<Endpoint method="GET" path="/v1/account" auth="bearer" />`).

### Source of truth

The docs describe what the code does. When a product changes, update the page from its repository:

| Section | Repository |
| --- | --- |
| Cloud IDE | `coaade-cloud-ide`, `coaade-cloud-api` (`src/lib/ide/`) |
| Plans and limits | `coaade-cloud-api/src/lib/catalog.ts`, `src/lib/ide/plan-limits.ts` |
| API reference | `coaade-cloud-api/src/routes/` |
| Desktop App | `coaade-manager-frontend` |
| CLI | `coaade-cli` |
| StrataFlow | `strataflow` |
| Models | `coaade-code-slm/docs/06-models/` |

Internal material (the admin dashboard, deployment and infrastructure, Stripe setup, environment variables, training data and costs) stays out of these public docs.

## Search and AI

- Search runs on a static Orama index built at build time (`/api/search.json`).
- `/llms.txt` and `/llms-full.txt` expose the docs for AI assistants, and every page has **Copy Markdown**.

## Hosting

`amplify.yml` builds the static site on AWS Amplify and serves `out/`. Point `docs.coaade.com` at the Amplify app.
