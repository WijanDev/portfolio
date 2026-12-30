# Practices to review before implementation

Review this list at the start of each ticket. Then read [`docs/docs.md`](../docs/docs.md) and current library documentation.

## Industry practices

| Practice | How Portfolio applies it |
| --- | --- |
| [AGENTS.md](https://agents.md/) | Root [`AGENTS.md`](../AGENTS.md) is the always-on agent contract |
| [Agent Skills](https://agentskills.io/) | Procedures live in [`.agents/skills/`](skills/) |
| Test behavior, not implementation details | Tests cover user-visible rendering, interactions, routing, and server input/error handling |
| Ticket evidence | Proof of resolution is on the pull request linked to the Jira ticket; prefer more proof and visual/E2E proof for UI work. Do not commit evidence to git |
| Independent review | A new reviewer records the result on the pull request; the implementer fixes findings (fast track allowed only for trivial copy/project-data edits) |
| Pull request as the handoff | The synchronizer opens a PR and checks CI. GitHub auto-merge completes low and medium risk pull requests after the required checks are green and no review requests changes. Sensitive paths wait for a human merge. Nobody can bypass the required checks |
| Docs as code | `docs/` and `README.md` change in the same ticket as the behavior |
| Work tracking in Jira | Jira project `PF` is the only ticket store. If Jira cannot be read, stop. Do not invent a local ticket file. Writing rules live in [`skills/write-jira-ticket/SKILL.md`](skills/write-jira-ticket/SKILL.md) |
| Server boundary validation | Validate contact form payloads with Zod in `src/server/` and escape/sanitize user-controlled email HTML |
| Secrets hygiene | No secrets (`BREVO_API_KEY`, `CONTACT_EMAIL`, tokens) in git, docs, or tickets |
| Progressive disclosure | Agents read `AGENTS.md` first, then skills and docs as needed |

## Project practices

- Current code map: [`docs/docs.md`](../docs/docs.md)
- Frontend: React 19, TanStack Start + TanStack Router (file-based routes in `src/routes/`), Tailwind CSS 4 + VS Code CSS theme variables (`src/styles.css`), Shadcn/Radix UI + Vaul drawer
- Server & runtime: TanStack Start server functions (`src/server/send-email.ts`), Nitro (`vite.config.ts`), Brevo (`@getbrevo/brevo`)
- Validation: Zod 4 schemas (`src/server/email-service.ts`)
- Tests: Vitest 4 + Testing Library (`@testing-library/react`) + `jsdom` + `@vitest/coverage-v8`; suite lives in `tests/` (`components/`, `routes/`, `server/`, `scaffold/`)
- Typecheck: `node scripts/generate-route-tree.mjs && npm run typecheck`
- Build: `npm run build`
- Performance & UX: keep Lighthouse scores high, avoid shipping devtools in production (`mode !== 'production'`), verify mobile drawer and desktop VS Code layout
- Ticket evidence: put it on the pull request linked to the Jira ticket. Do not commit evidence to git
- Jira writing: look up current Jira Cloud field, work-type, and MCP field names at write time; do not rely on memory

## Library lookup

Before using or changing a library API, read current docs (Context7 or official docs) for:

- TanStack Start server functions and build plugins
- TanStack Router file-based routing and `@tanstack/router-generator`
- Vite 8 and Nitro build options
- Tailwind CSS 4 and Shadcn/Radix UI primitives
- Brevo Node SDK (`@getbrevo/brevo`)
- Vitest 4 and Testing Library

Do not rely on memory for framework APIs.

## Security checklist

- [ ] Server inputs validated with Zod on the server boundary (`src/server/`)
- [ ] User-controlled strings escaped before interpolation into HTML email templates
- [ ] No API keys, tokens, or `.env` files committed
- [ ] Production build strips devtools (`mode !== 'production'`)

## Testing checklist

- [ ] Happy path covered
- [ ] Validation or failure path covered (especially forms and `src/server/`)
- [ ] `npm test`, `npm run typecheck`, and `npm run build` pass
- [ ] Evidence on the pull request linked to the Jira ticket

## Documentation checklist

- [ ] `docs/docs.md` updated if routes, stack, or workflow changed
- [ ] Relevant `docs/features/**` doc updated if touched
- [ ] `README.md` updated if commands or layout changed
