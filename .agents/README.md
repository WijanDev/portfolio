# Agent operating system

This folder is the vendor-neutral home for Portfolio's agent workflow. Cursor, Codex, and other Agent Skills clients can read [skills/](skills/).

| Path | Purpose |
| --- | --- |
| [roles.md](roles.md) | Orchestrator, implementer, reviewer, synchronizer, and the orchestrator model floor |
| [workflow.md](workflow.md) | E2E development loop and documented fast track for trivial copy or project-data edits |
| [practices.md](practices.md) | Industry and project practices the agent must review |
| [git-flow.md](git-flow.md) | Trunk-based branches, PRs to `main`, auto-merge for low and medium risk, human merge for sensitive paths |
| [skills/](skills/) | `plan-feature` is the orchestrator entry point; `write-jira-ticket` writes the Jira contract |
| [templates/](templates/) | Feature-plan, ticket, test-plan, evidence, and review templates |

Always-on contract: [`../AGENTS.md`](../AGENTS.md).

Product and workflow docs stay in [`../docs/docs.md`](../docs/docs.md) and [`../docs/features/`](../docs/features/). Name those files by feature name. The live ticket contract is the Jira work item written by [`write-jira-ticket`](skills/write-jira-ticket/SKILL.md). Jira project `PF` is the only ticket store. Plans, reviews, and ticket evidence stay out of git. If Jira cannot be read, stop. This folder tells the agent **how** to work; it does not replace those sources of truth.
