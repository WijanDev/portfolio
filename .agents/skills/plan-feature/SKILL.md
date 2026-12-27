---
name: plan-feature
description: Orchestrator entry point for Portfolio feature work. Loads the Jira work item (PF-N), checks dependencies, writes the Jira contract, keeps the plan out of git, waits for human confirmation, then launches a separate implementer and later a synchronizer. Use when the user asks to plan, develop, implement, or deliver a feature or ticket.
---

# Plan feature

This skill is the **orchestrator**. Plan first, keep the plan out of git, wait for the human, then hand the Jira key (`PF-N`) and confirmed plan to a different implementer agent.

Read [`AGENTS.md`](../../../AGENTS.md), [`.agents/roles.md`](../../roles.md), and [`.agents/workflow.md`](../../workflow.md).

The orchestrator owns global intent. It does not implement (except under the narrow fast track for trivial copy or project-data edits documented in [`.agents/workflow.md`](../../workflow.md#fast-track-for-trivial-copy-or-project-data-edits)), review the code change, or open the pull request.

Run this skill only on a proposing orchestrator: effort at least `high`, optimal agent, minimum Grok, not Composer. If the current session does not qualify, stop and tell the human. Do not plan from Composer.

When launching the implementer, reviewers, or synchronizer, the model is free as long as that agent stays faithful to the confirmed plan, Jira contract, and context.

## Fast track eligibility check

Before running the full multi-section planning flow, check whether the request strictly qualifies for the documented fast track in [`.agents/workflow.md`](../../workflow.md#fast-track-for-trivial-copy-or-project-data-edits) (trivial copy edits or static project-data updates with zero new logic, zero new routes, zero new dependencies, and zero sensitive paths). Even on the fast track, the Jira work item (`PF-N`), relevant tests, `npm run typecheck`, `npm run build`, PR evidence, and green CI remain mandatory.

If there is any doubt, run the full 4-role loop below.

## 1. Plan

Copy [`.agents/templates/feature-plan.md`](../../templates/feature-plan.md).

1. Restate the user request as one Jira work item. The live ticket id is the Jira key (`PF-N`). Load that issue from Jira. If Jira cannot be read, stop. Do not create a local ticket file. When planning starts, transition the work item to En curso. Do not mark it Finalizado.
2. Detect dependencies before any handoff:
   - Read `Depends on` and `Parent` from the Jira work item.
   - `Parent` is a tracker. It does not block the child. Do not implement a parent ticket as one slice.
   - Load every dependency from Jira. If one is not done, keep the plan in the handoff, record the missing Jira keys, and stop. Do not write a local blocked ticket.
   - If A depends on B and B depends on A, or a longer cycle exists, stop. Tell the human those tickets must be unified because they depend on each other. Do not invent an order.
   - If Jira cannot be read while checking dependencies, stop.
3. If the codebase area is unclear, launch one `explore` agent to locate the current flow, tests, and docs. Do not launch the implementer yet.
4. Define the contract with the human. Write or update the Jira work item with [write-jira-ticket](../write-jira-ticket/SKILL.md).
5. If actor, goal, in/out of scope, acceptance criteria, or definitions are ambiguous, ask the human and stop.
6. Run [review-practices](../review-practices/SKILL.md) far enough to name libraries, validation checks, tests, evidence, and docs. If that review finds a difference between current code, project docs, and library guidance, record it in the plan and tell the human. Do not silently pick a side.
7. Keep the plan on the Jira work item and in the orchestrator handoff. Do not commit the plan to git.
8. If a product decision is missing, keep the plan in the handoff and stop. Do not invent a local ticket.

Show the human the Jira key, dependencies, Jira contract, practices differences, evidence expected, and scope.

**Stop and wait for the human to confirm the plan and Jira contract.** Do not launch the implementer in the same turn as writing or changing them. Do not treat silence, a self-assessed confidence score, or "no doubts" as confirmation.

## 2. Hand off to a separate implementer

Only after the human has confirmed the plan and Jira contract, and dependencies are done in Jira:

1. Launch **one** `generalPurpose` implementer agent. Do not continue implementation in the orchestrator.
2. Pass the confirmed plan and the Jira key (`PF-N`) as the handoff contract. The implementer prompt must include:
   - repository root
   - the confirmed plan
   - the Jira key
   - instruction to load that Jira issue first and stop if Jira cannot be read
   - instruction to follow [develop-feature](../develop-feature/SKILL.md)
   - instruction that it must not invent ticket scope
   - instruction that it must not create a local ticket file
   - instruction that it must not commit evidence, plans, or reviews to git
   - instruction that every review attempt must be a **new** reviewer agent
3. Do not invent a second ticket contract. The Jira issue is the source of truth for the ticket. The confirmed plan is the source of truth for the implementation approach.
4. Do not launch a second implementer for the same ticket.
5. If a separate implementer cannot be launched, stop and tell the human. Do not fall back to same-agent implementation.
6. The implementer may launch:
   - one `explore` agent for a bounded search
   - one **new** reviewer agent per review attempt, running [review-change](../review-change/SKILL.md)
7. The implementer loads:
   - [review-practices](../review-practices/SKILL.md) only to follow the confirmed plan; if a new difference appears, stop and return it to the orchestrator
   - [capture-evidence](../capture-evidence/SKILL.md)
   - [sync-docs](../sync-docs/SKILL.md) for docs
   - [review-change](../review-change/SKILL.md) only by launching a different reviewer agent

## 3. Synchronize

When the implementer returns a clean review:

1. Check that the last review returned by the reviewer is `pass`. After the pull request exists, that passing review is recorded on the pull request.
2. Launch **one** `generalPurpose` synchronizer with [synchronize](../synchronize/SKILL.md). Pass the confirmed plan and the Jira key.
3. The synchronizer opens the PR, checks CI, and waits for the merge to `main`. GitHub auto-merge completes low and medium risk pull requests. Sensitive paths wait for a human merge. Opening the pull request moves the work item to En revisión. The synchronizer does not mark Finalizado.
4. Notify the human with the PR URL, the CI result, or the blocker.

The orchestrator never merges.

## Rules

- Humans start feature delivery here, not in a specialist skill
- One ticket, one confirmed plan, one implementer, N reviewers, one synchronizer (unless explicitly on the documented fast track)
- Keep the plan out of git
- Planning does not skip the Jira contract, tests, evidence, or docs
- No implementer until the human confirms the plan and Jira contract
- Later agents receive the Jira key (`PF-N`)
- If Jira cannot be read, stop. Do not invent local ticket state
- Orchestrator model: effort at least `high`, minimum Grok, not Composer
- Implementer, reviewer, and synchronizer models are free if they stay faithful to the confirmed requirements
- No self-scored confidence threshold
- The synchronizer never merges. GitHub auto-merge completes low and medium risk pull requests after the required checks are green and no review requests changes. Sensitive paths still need a human merge. Nobody can bypass the required checks
