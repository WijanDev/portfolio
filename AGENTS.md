# Portfolio agent guide

README for coding agents. Humans start at [README.md](README.md) and [docs/docs.md](docs/docs.md).

## Product

VS Code Portfolio is a public interactive developer portfolio built as **one TanStack Start app** (React 19, TanStack Router, Vite 7, Tailwind CSS 4, Shadcn/Radix UI, Nitro) with a single server function (`src/server/send-email.ts` + `src/server/email-service.ts`) backed by Brevo for the contact form. There is no authentication and no database.

## Source of truth

| Kind | Location |
| --- | --- |
| Agent operating system | [`.agents/`](.agents/README.md) |
| Product and workflow docs | [`docs/docs.md`](docs/docs.md) |
| Workflow feature docs | [`docs/features/`](docs/features/) |
| Work tracking | [Jira project PF](https://wijandev.atlassian.net/projects/PF) |
| Jira writing | [`.agents/skills/write-jira-ticket/SKILL.md`](.agents/skills/write-jira-ticket/SKILL.md) |
| Feature plans | Jira work item and the orchestrator handoff. Do not commit plans to git |
| Independent reviews | The pull request. Do not commit review files to git |
| Ticket evidence | Put on the pull request linked to the Jira ticket. Do not commit evidence to git |

Do not invent a second docs system. Documentation lives under `docs/`: start at [`docs/docs.md`](docs/docs.md), then [`docs/features/`](docs/features/). Name those files by feature name. Do not name documentation by a Jira key.

The only ticket store is Jira project `PF`. The only ticket id is the Jira key (`PF-N`). The orchestrator defines that contract with the human and writes it with `write-jira-ticket`. Later agents receive the Jira key and load the work item from Jira. Do not create a local ticket file. If Jira cannot be read, stop. Do not invent a local ticket, plan-only substitute, or other local ticket state.

Cursor also applies [`.cursor/rules/development-loop.mdc`](.cursor/rules/development-loop.mdc).

Git flow: [`.agents/git-flow.md`](.agents/git-flow.md). `main` is the target trunk-based integration line and GitHub default branch (`production` remains active only until the repository branch rename completes). Ticket branches are `feat/PF-<jira-key>-slug` (or cloud `cursor/pf-<jira-key>-slug-...`). PRs target the default branch (`main`).

## Human entry point

Feature work starts with the [`plan-feature`](.agents/skills/plan-feature/SKILL.md) skill. That orchestrator loads the Jira work item, writes the plan, defines the contract with the human, writes the contract to Jira with [`write-jira-ticket`](.agents/skills/write-jira-ticket/SKILL.md), waits for the human to confirm the plan, then launches a separate implementer. After a passing independent review, the orchestrator launches a synchronizer. Later agents receive the Jira key.

Roles: [`.agents/roles.md`](.agents/roles.md). The orchestrator must be a proposing model with effort at least `high`, minimum Grok, not Composer. Implementer, reviewer, and synchronizer may use any model that stays faithful to the confirmed plan and context.

## Mandatory development loop

Every implementation task follows [`.agents/workflow.md`](.agents/workflow.md):

1. Plan the feature with `plan-feature`, load the Jira work item, check dependencies in Jira, keep the plan out of git, write the Jira contract with `write-jira-ticket`, and wait for human confirmation
2. If the Jira contract or acceptance criteria are unclear, ask the human before locking them
3. Check industry and project practices. Report differences; do not assume a side
4. Implement with TDD: failing tests first, then the code
5. Cover new or changed behavior with tests and run `npm test`, `npm run typecheck`, and `npm run build`
6. Put evidence on the pull request linked to the Jira ticket. Do not commit evidence, plans, or reviews to git
7. Update the implicated `docs/` files and `README.md` if applicable
8. Do not create a local ticket file. Jira holds the ticket. Planning start and implementation start move the work item to En curso. Put the unpadded Jira key (`PF-N`) on the branch, the commit message, and the pull request title. Jira Automation moves it to En revisión when the pull request opens, and to Finalizado only after the merge to `main`. Agents do not mark Finalizado
9. Launch a new reviewer for every review attempt until a review passes. Record the review on the pull request once that pull request exists
10. The synchronizer opens the PR, checks CI, and waits for the merge to `main`

A **documented fast track** exists in [`.agents/workflow.md`](.agents/workflow.md#fast-track-for-trivial-copy-or-project-data-edits) strictly for trivial copy edits or project-data updates (for example updating copy or adding a project entry with no new logic, routing, or sensitive paths). Even on the fast track, the unpadded Jira key (`PF-N`), relevant tests, PR evidence, and green CI remain mandatory.

A task is not done if tests, evidence, docs, independent review (when not on fast track), PR, CI, or merge were skipped.

## Commands

```bash
npm ci --ignore-scripts
npm run dev
npm test
npm run test:coverage
npm run typecheck
npm run build
```

Local app: `http://localhost:3000`.

## Hard rules

- Keep secrets out of git (`BREVO_API_KEY`, `CONTACT_EMAIL`, tokens). Never commit `.env` or secret values.
- Server-side input validation and email delivery stay on the TanStack Start server boundary (`src/server/`).
- The implementer never invents ticket scope.
- The reviewer is never the implementer and never a previous reviewer on the same ticket.
- Developing a ticket through this loop includes the pull request after a clean independent review. Do not commit unrelated work.
- Prefer Context7 or official docs before using a library API.
- After UI changes, leave evidence and verify the affected flow when tools are available.
- No agent merges a pull request. GitHub auto-merge queues low and medium risk changes and merges them after the required checks are green and no review requests changes. Nobody can bypass those checks. A human merge stays mandatory for sensitive paths: `src/server/**`, `.github/workflows/**`, `vite.config.ts`, and agent permissions and branch rules. See [`.agents/git-flow.md`](.agents/git-flow.md).
- If Jira cannot be read, stop. Do not invent a local ticket file.
- Do not commit ticket evidence, feature plans, or review files. Put future evidence on the pull request linked to the Jira ticket.

## Skills

Project skills live in [`.agents/skills/`](.agents/skills/). Load the matching skill before doing that kind of work:

- `plan-feature` — orchestrator: Jira ticket, dependencies, plan, human confirmation, launch implementer and synchronizer
- `write-jira-ticket` — orchestrator only: write or update a PF Jira work item as the live ticket contract
- `develop-feature` — implementer: TDD, code, docs, evidence, launch reviewers
- `review-practices` — check practices and report differences
- `sync-docs` — update `docs/` and `README.md`. Do not write a local ticket file
- `capture-evidence` — put ticket proof on the pull request linked to the Jira ticket
- `review-change` — independent reviewer; record the result on the pull request
- `synchronize` — PR, CI, wait for merge. Do not mark the Jira issue Finalizado
