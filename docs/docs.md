# Portfolio documentation

VS Code Portfolio is an interactive public developer portfolio built as one TanStack Start app styled to emulate Visual Studio Code.

This folder is the lightweight source of truth for how the app and its development workflow are built **today**. Tickets live only in [Jira project PF](https://wijandev.atlassian.net/projects/PF). Agents follow [`../AGENTS.md`](../AGENTS.md) and [`.agents/workflow.md`](../.agents/workflow.md).

## Start here

| Document | What it covers |
| --- | --- |
| [docs.md](./docs.md) | High-level product, routes, stack, commands, and workflow summary |
| [features/jira-status-automation.md](./features/jira-status-automation.md) | Jira project `PF` linking, Automation rules, and the `Jira key` check |
| [features/pull-request-template.md](./features/pull-request-template.md) | Repository PR template and body validation helper |
| [features/release-notes.md](./features/release-notes.md) | Automated prerelease notes (`notes-pr-<N>`) on merges to `main` |

## Stack at a glance

| Area | Choice |
| --- | --- |
| Language & Runtime | TypeScript 5.9, Node 24, npm 11 (pinned by `packageManager` in `package.json` so Cloudflare Workers Builds and CI install with the same npm) |
| Frontend | React 19, TanStack Start + TanStack Router (file-based routing), Vite 8, Tailwind CSS 4, Shadcn/Radix UI, Vaul, Lucide |
| Server & Build | TanStack Start server functions (`src/server/`), Nitro (`vite.config.ts`), Zod 4, Brevo (`@getbrevo/brevo`) |
| Tests & Quality | Vitest 4, Testing Library, `jsdom`, `@vitest/coverage-v8`, TypeScript `tsc --noEmit`, SonarQube Cloud |
| Governance & CI | GitHub Actions (`ci.yml`, `review-gate.yml`, `auto-merge.yml`, `jira-key.yml`, `release-notes.yml`), Dependabot, `CODEOWNERS`, `Development shield` ruleset |

## Application map

- `src/router.tsx` & `src/routeTree.gen.ts` — TanStack Router setup and generated file-based route tree
- `src/routes/__root.tsx` — Root shell, layout, theme, and dev-only devtools
- `src/routes/index.tsx` — Home / introduction view
- `src/routes/projects.tsx` — Projects showcase
- `src/routes/contact.tsx` — Contact form styled as CSS, posting to `sendEmail`
- `src/routes/package.tsx` — Curated dependencies view
- `src/routes/debug.tsx` — Interactive debug session simulation
- `src/components/` — VS Code IDE chrome (`ActivityBar`, `Sidebar`, `Tabs`, `StatusBar`, `Layout`, `ThemeToggle`, `JsonCode`, `CssCode`, `ProjectComponent`, `ui/drawer`)
- `src/server/send-email.ts` & `src/server/email-service.ts` — Zod-validated TanStack Start server function sending contact emails through Brevo (`BREVO_API_KEY`, `CONTACT_EMAIL`)
- `tests/` — Vitest test suites (`components/`, `routes/`, `server/`, `scaffold/`, `router.test.tsx`)

## Development workflow

Feature work starts with [`plan-feature`](../.agents/skills/plan-feature/SKILL.md) on a proposing orchestrator (`effort >= high`, minimum Grok, not Composer). The orchestrator loads the `PF-N` Jira work item, checks dependencies, writes the contract with `write-jira-ticket`, waits for human confirmation, then hands off to a separate implementer (`develop-feature`). Every review attempt uses a brand-new independent reviewer (`review-change`), and after a passing review the synchronizer (`synchronize`) opens the PR and monitors CI.

A **documented fast track** in [`.agents/workflow.md`](../.agents/workflow.md#fast-track-for-trivial-copy-or-project-data-edits) covers trivial copy or static project-data edits (no new logic, routing, or sensitive paths). On every change — including the fast track — the `PF-N` Jira key, tests, PR evidence (never committed to git), and green CI remain mandatory.

No agent merges a pull request. GitHub auto-merge (`AUTO_MERGE_TOKEN`) completes low and medium risk pull requests after required checks are green and no review requests changes. Sensitive paths (`src/server/**`, `.github/workflows/**`, `vite.config.ts`, agent and branch governance files) require a human merge via `CODEOWNERS`.

## Commands

```bash
npm ci --ignore-scripts
npm run dev
npm test
npm run test:coverage
npm run typecheck
npm run build
```
