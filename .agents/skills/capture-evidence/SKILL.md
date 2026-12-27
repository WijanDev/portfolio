---
name: capture-evidence
description: Puts proof that a Portfolio ticket is resolved on the pull request linked to the Jira ticket. Evidence can be test runs, typecheck/build output, screenshots, or other artifacts. Do not commit evidence to git.
---

# Capture evidence

Copy [`.agents/templates/evidence.md`](../../templates/evidence.md) onto the pull request linked to the Jira ticket. Do not write evidence files into the repository. Do not attach evidence to Jira.

Evidence is anything that shows the ticket outcome is true. Use as many kinds as the ticket can support. Prefer visual/browser proof for UI changes in addition to automated tests.

## Kinds

- Green automated tests (`npm test`, `npm run test:coverage`), `npm run typecheck`, and `npm run build`
- Browser screenshots or a recorded user flow for UI/responsive/theme changes
- CLI output for chores that change process, git, or docs
- Review records are validation, not a substitute for ticket evidence

## Steps

1. Collect the strongest available proof for the happy path and one important validation or failure path when applicable.
2. For user-visible work, exercise the flow (desktop and mobile drawer when relevant), do not only capture a still image.
3. Put the proof on the pull request linked to the Jira ticket.
4. If that pull request does not exist yet, keep the proof in the handoff and post it on the pull request as soon as it is linked.
5. Record the Jira key (`PF-N`), commands or URLs, result, and a note per artifact on that pull request.
6. Do not commit secrets, API keys, `.env` files, or evidence files to git.

## Skip

Skip only when the Jira work item says there is nothing observable to prove. That skip itself is recorded on the pull request linked to the Jira ticket.
