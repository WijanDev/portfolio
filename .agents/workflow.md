# Autonomous development workflow

Use this loop for every feature, bugfix, refactor, server change, CI change, or migration ticket. Do not start coding from a vague request.

Roles: [roles.md](roles.md). Humans start at [skills/plan-feature/SKILL.md](skills/plan-feature/SKILL.md). The orchestrator loads the work item from Jira, defines the contract with the human, writes it to Jira with [skills/write-jira-ticket/SKILL.md](skills/write-jira-ticket/SKILL.md), keeps the plan out of git, waits for human confirmation, then launches a separate implementer. Later agents receive the Jira key (`PF-N`). The implementer runs [skills/develop-feature/SKILL.md](skills/develop-feature/SKILL.md). A new reviewer runs [skills/review-change/SKILL.md](skills/review-change/SKILL.md) on every attempt. After a pass, the orchestrator launches [skills/synchronize/SKILL.md](skills/synchronize/SKILL.md).

The only ticket store is [Jira project PF](https://wijandev.atlassian.net/projects/PF). The only ticket id is the Jira key (`PF-N`). If Jira cannot be read, stop. Do not create a local ticket file or any other local ticket state.

Copy and track:

```
- [ ] 0. Plan, dependencies, and human confirmation
- [ ] 1. Intake from Jira
- [ ] 2. Jira contract and acceptance criteria
- [ ] 3. Practices review
- [ ] 4. Implementation (TDD)
- [ ] 5. Tests, typecheck, and build
- [ ] 6. Evidence
- [ ] 7. Documentation
- [ ] 8. No local ticket file
- [ ] 9. Independent review loop
- [ ] 10. Synchronize PR, CI, and merge
```

## Fast track for trivial copy or project-data edits

To keep a small portfolio agile without sacrificing quality, a **documented fast track** is allowed **only** when **every** condition below holds:

- The change is strictly trivial copy editing (typos, bio text, wording) or static project-data updates (for example adding or editing an entry in `src/routes/projects.tsx`, `src/routes/index.tsx`, or `src/routes/package.tsx`).
- It introduces **no** new business logic, **no** new routes, **no** new dependencies, and touches **zero** sensitive paths (`src/server/**`, `.github/**`, `vite.config.ts`, `AGENTS.md`, `.agents/**`, `.cursor/**`, `scripts/**`).

What the fast track simplifies:

- The orchestrator may skip writing a full multi-section feature plan and may implement the trivial edit directly instead of spawning a separate implementer + independent reviewer round.

What remains **mandatory** on the fast track (no exceptions):

- A Jira work item (`PF-N`) with the unpadded key on the branch, commit message, and pull request title
- Running and passing the relevant tests (`npm test`), `npm run typecheck`, and `npm run build`
- Posting evidence on the pull request (never committed to git)
- Filling `.github/pull_request_template.md`
- Green CI (`Run Tests & Coverage`, `SonarCloud Code Analysis`, `Typecheck`, `Build`, `No failing reviews`) and GitHub auto-merge (no agent ever runs `gh pr merge` or marks Jira `Finalizado`)

If any doubt exists about whether a change is trivial, use the full 4-role loop below.

## 0. Plan and confirmation

1. Follow [skills/plan-feature/SKILL.md](skills/plan-feature/SKILL.md). The orchestrator must be a proposing model: effort at least `high`, minimum Grok, not Composer. If the session does not qualify, stop.
2. Load each dependency from Jira by key. Block the ticket if a dependency is not done in Jira. If Jira cannot be read, stop. If dependencies cycle, stop and unify those tickets. Do not record the block as a local ticket file.
3. `Parent` is a tracker, not a blocking dependency. Do not implement a parent as one slice.
4. Write the plan from [templates/feature-plan.md](templates/feature-plan.md). Keep it on the Jira work item and in the orchestrator handoff. Do not commit the plan to git.
5. If a product decision is missing, keep the plan in the handoff and stop. Do not invent a local blocked ticket.
6. Show the human the plan and the Jira contract. Wait for confirmation. Do not launch the implementer in that same turn.
7. After confirmation, launch one implementer and pass the confirmed plan and the Jira key. The orchestrator does not implement.

A self-scored confidence percentage is not confirmation.

## 1. Intake

1. Read [`AGENTS.md`](../AGENTS.md) and [`docs/docs.md`](../docs/docs.md).
2. Load the work item from Jira by key. That issue is the contract. If Jira cannot be read, stop. Do not look for a local ticket file and do not create one.
3. If the ticket is blocked on a product decision or an unfinished Jira dependency, stop and tell the human. Do not write a local blocked file.

One ticket at a time unless the user asks for a batch.

Open `feat/PF-<jira-key>-slug` (or cloud `cursor/pf-<jira-key>-slug-...`) from `main` as described in [git-flow.md](git-flow.md).

## 2. Jira contract

The orchestrator defines the contract with the human and writes it to Jira with [skills/write-jira-ticket/SKILL.md](skills/write-jira-ticket/SKILL.md). The implementer never invents ticket scope. Later agents receive the Jira key.

If the work adds or changes user-visible or server behavior:

1. Write the Jira work item with actor, goal, in/out of scope, acceptance criteria, and dependencies.
2. If actor, goal, scope, acceptance criteria, or definitions are unclear, ask the human before locking the contract.

Do not implement new behavior that has no written acceptance criteria on the Jira work item.

## 3. Practices review

Before writing code, follow [skills/review-practices/SKILL.md](skills/review-practices/SKILL.md) and [practices.md](practices.md).

- Read [`docs/docs.md`](../docs/docs.md) and relevant files in `docs/features/`.
- Look up current library docs for any API you will call.
- If current code, docs, the plan, and library guidance differ, report the difference and wait. Do not assume a side.

## 4. Implementation

- Change only what the confirmed Jira contract and plan require.
- Keep server input validation and email delivery on the TanStack Start server boundary (`src/server/`).
- Do not leave debug logs or placeholder handlers.

## 5. Tests, typecheck, and build

Use TDD. Write the failing tests first, then the code that makes them pass.

| Layer | Where tests live |
| --- | --- |
| Components / UI | `tests/components/` |
| Routes / views | `tests/routes/` and `tests/router.test.tsx` |
| Server functions & services | `tests/server/` |
| Workflow / governance contracts | `tests/scaffold/` |
| Ticket evidence | Put on the pull request linked to the Jira ticket |

Minimum for new behavior:

- Happy path
- Validation or failure path (especially for `src/server/` and forms)

Run `npm test`, `npm run typecheck`, and `npm run build`, and fix failures before continuing.

## 6. Evidence

Evidence is any proof that the ticket is resolved: green tests, `npm run typecheck`, `npm run build`, screenshots, CLI output, or a combination. Prefer more proof, and prefer E2E/browser proof for visual changes.

Follow [skills/capture-evidence/SKILL.md](skills/capture-evidence/SKILL.md). Put the proof on the pull request linked to the Jira ticket. If that pull request does not exist yet, keep the proof in the handoff and post it on the pull request as soon as it is linked. Do not commit evidence to git.

## 7. Documentation

Follow [skills/sync-docs/SKILL.md](skills/sync-docs/SKILL.md).

Update every implicated file:

- [`docs/docs.md`](../docs/docs.md) if routes, stack, or workflow status changed
- `docs/features/**` for touched workflow/feature docs
- [`README.md`](../README.md) if public commands or structure changed

Docs describe the code as it is after the change.

## 8. No local ticket file

In the same change set:

- Keep the feature plan on the Jira work item and in the orchestrator handoff. Do not commit it to git
- Do not create, move, or edit a local ticket file
- Add follow-up work as new Jira issues instead of silently expanding scope
- Planning starts: move the work item to En curso. Implementation starts: move it to En curso if it is still Por hacer
- Put the unpadded Jira key (`PF-N`) on the branch, the commit message, and the pull request title
- Do not mark the work item Finalizado. Jira Automation does that only after the linked pull request merges to `main`

## 9. Independent review

The implementer launches a **new** reviewer for each attempt and passes the confirmed plan, the Jira key, and the attempt number. Follow [skills/review-change/SKILL.md](skills/review-change/SKILL.md).

The reviewer returns the result to the implementer and does not fix the code. After the pull request exists, that review is recorded on the pull request. Do not commit a review file to git.

If the review fails:

1. The implementer fixes the findings
2. Re-runs the affected tests and refreshes evidence
3. Launches a different reviewer

Repeat until a reviewer records `pass`. Do not reuse a reviewer agent.

## 10. Synchronize

After a pass, the orchestrator launches the synchronizer and passes the Jira key with the confirmed plan.

1. Commit if needed, push, open a pull request against `main`. Fill the body from `.github/pull_request_template.md`, including the Jira ticket and how to test
2. Wait for the required checks
3. Wait for the merge to `main`. GitHub auto-merge completes low and medium risk pull requests after those checks are green and no review requests changes. Sensitive paths wait for a human merge. The synchronizer does not run `gh pr merge`
4. Do not mark the Jira issue Finalizado

The ticket is not done when the PR opens. Opening the linked pull request moves the work item to En revisión. It is done when `main` contains the merge, and Jira Automation then moves it to Finalizado. Plan start, branch creation, and CI failure do not move it to Finalizado. When CI fails, Jira Automation comments on the work item and leaves the status unchanged. Nobody can bypass the required checks.

## Done criteria

The synchronizer reports the merge only when:

- The work item was loaded from Jira by key (`PF-N`)
- Jira acceptance criteria are met or explicitly deferred in a new Jira issue
- Tests, `npm run typecheck`, and `npm run build` pass
- Evidence is on the pull request linked to the Jira ticket, or a recorded skip
- Docs match the code
- An independent reviewer returned a passing review recorded on the pull request (unless explicitly eligible for the trivial fast track)
- The pull request exists and CI passed
- The pull request is merged to `main`
- No local ticket file was created
- The user was notified
- No unrelated files were changed
- No evidence, plan, or review file was committed to git

If Jira cannot be read at any step that needs the ticket, stop and report that gap. Do not invent local ticket state.
