# Feature plan — PF-XXX

- **Store:** Jira work item and orchestrator handoff. Do not commit this plan to git
- **Request:**
- **Ticket:** PF-XXX
- **Parent:**
- **Depends on:**
- **Branch:** `feat/PF-XXX-slug`
- **Jira:** PF-N
- **Orchestrator:** `plan-feature`
- **Implementer:** separate agent (or orchestrator only under the documented trivial fast track)
- **Reviewer:** new agent per attempt
- **Synchronizer:** separate agent after a passing review

## Goal

## Scope

- In:
- Out:

## Dependencies

- Blocking tickets and whether each is Finalizado in Jira
- Cycle check

## Jira contract

- Key:
- Work type:
- Outcome:
- Acceptance criteria:

## Practices and libraries

- Differences reported:

## Tests

- Happy path:
- Validation / failure:
- TDD: failing tests first

## Evidence

- Put proof on the pull request linked to the Jira ticket
- Strongest proof expected:

## Docs

- 

## Open decisions

- None / list blockers
- Jira-contract questions for the human, if any
- Practices differences waiting on the human, if any

## Human confirmation

- Plan confirmed / waiting
- Jira contract confirmed / waiting

## Handoff

The orchestrator writes this plan, writes the Jira contract, waits for human confirmation, then launches one implementer with the confirmed plan and the Jira key. The implementer follows `develop-feature`. Reviewers record the result on the pull request. The synchronizer opens the PR after a pass and uses the Jira key in the PR title. Do not create a local ticket file. Do not commit this plan to git. If Jira cannot be read, stop.
