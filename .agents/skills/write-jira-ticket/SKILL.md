---
name: write-jira-ticket
description: Orchestrator skill that writes or updates a Portfolio Jira work item (PF-N) as an implementable spec. Ask the human when acceptance criteria or definitions are ambiguous. The implementer must not invent ticket scope.
---

# Write Jira ticket

This skill belongs to the **orchestrator**. The implementer never invents ticket scope. The orchestrator must be a proposing model: effort at least `high`, minimum Grok, not Composer.

The orchestrator defines the contract with the human and writes that contract to the Jira work item. Later agents receive the **Jira key** (`PF-N`).

Read [reference.md](reference.md) for the ticket template, sample Historia and Tarea bodies, and source links.

Look up current Jira Cloud field, work-type, and Atlassian MCP schemas at write time. Do not rely on memory for MCP field names.

## Project contract

| Item | Value |
| --- | --- |
| Site | `wijandev.atlassian.net` |
| Project | `PF` |
| Work types | `Epic`, `Historia`, `Tarea` |
| Ticket id | Jira key only (`PF-1`) |
| Summary | `PF-1 — title` |
| Label | `pf-1` |
| Dependencies | `Blocks` links for `Depends on` |
| Ticket text | English |

Use `Historia` for behavior work, `Tarea` for chores and spikes, and `Epic` for parent trackers. `Subtask` is outside this writing contract.

The only ticket id is the Jira key.

## Description sections

Write these sections on every work item:

1. Jira key
2. Outcome
3. In scope / out of scope
4. Constraints
5. Prior decisions
6. Acceptance criteria
7. Definition of Done pointer

A `Historia` also includes the user-story form:

`As a [actor], I want [goal] so that [reason]`

## Acceptance criteria

Each criterion is independent, outcome-focused, and measurable where needed. Use Given/When/Then when that form makes the check unambiguous.

A reviewer must be able to check the work item without guessing missing product decisions.

## Ready gate

Do not hand a work item to an implementer until it has:

- Actor
- Goal
- In scope and out of scope
- Acceptance criteria
- Dependencies

## Done gate

Done is the Portfolio loop already in force: tests, typecheck, build, evidence, docs, independent review (unless on the documented trivial fast track), pull request, CI, and merge to `main`. GitHub auto-merge completes low and medium risk pull requests after the required checks are green and no review requests changes. Sensitive paths still need a human merge. Point the work item at that loop. Do not invent a second Done list.

## Steps

1. Read the human request, existing `PF` work items, [`docs/docs.md`](../../../docs/docs.md), and related feature docs. Documentation is named by feature name. Do not name docs by Jira key.
2. Choose the work type: `Epic`, `Historia`, or `Tarea`.
3. Look up current MCP tool schemas and Jira Cloud field and work-type docs. Confirm the live names for summary, description, work type, labels, parent, and `Blocks` links.
4. Draft the title, description sections, and `Depends on` links. Do not invent a Jira key.
5. If actor, goal, in/out of scope, dependencies, acceptance criteria, or definitions are missing, ambiguous, or have more than one reasonable reading, ask the human and **stop**.
6. Ask like plan mode: name the open point, why it matters, and the realistic options when they exist. Wait for the answer.
7. After the human confirms, create a new work item or update the existing one. Use only the Jira key as the ticket id.
8. For a **new** item, read the key Jira returns. Then finalize that same item: summary `PF-N — title`, label `pf-n`, and the Jira-key section in the description. For an **existing** item, use its known key and keep those fields aligned.
9. Verify the summary, label, and description key on the written item before handoff.
10. For each `Depends on` key, create a `Blocks` link so the dependency blocks this work item.
11. Link named product docs from the Jira work item when a feature doc exists.
12. Show the human the Jira key, work type, outcome, in/out of scope, and acceptance criteria. Wait for confirmation before later agents start.
13. Hand later agents the Jira key.

Even when every point looks explicit, the orchestrator still shows the work item and waits for human confirmation before handoff.

## Rules

- The orchestrator owns this skill. The implementer does not invent ticket scope.
- Ticket text stays English. Jira UI field labels on this site may be Spanish; write the work-item text in English.
- Use only the Jira key. Do not create a local ticket file.
- If Jira cannot be read or written, stop. Do not invent a local ticket.
- Documentation stays in `docs/docs.md` and `docs/features/`, named by feature name.
- Do not set timeline dates, board configuration, or Plans from this skill.
- Keep secrets out of the work item.
