# Write Jira ticket reference

Look up current Jira Cloud and Atlassian MCP schemas at write time. Re-check field names and live work-type IDs on project `PF` once it is created on `wijandev.atlassian.net`.

## Sources

- Jira Cloud Platform REST API v3, create issue: https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post
- Jira Cloud Platform REST API v3, create issue link: https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-links/
- Jira Cloud Platform REST API v3, issue link types: https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-link-types/
- Site: https://wijandev.atlassian.net
- Project key: `PF`

## Expected work types on `PF`

| Name | Use |
| --- | --- |
| `Epic` | Parent tracker |
| `Tarea` | Chore or spike |
| `Historia` | Behavior work |

## Summary, label, and description template

- Summary: `PF-1 — title`
- Label: `pf-1`
- Description sections, in order:
  1. Jira key
  2. Outcome
  3. In scope / out of scope
  4. Constraints
  5. Prior decisions
  6. Acceptance criteria
  7. Definition of Done pointer

Historia items also include:

`As a [actor], I want [goal] so that [reason]`

## Sample Historia

Work type: `Historia`  
Summary: `PF-12 — Filter projects by technology tag`  
Label: `pf-12`

```
**Jira key:** PF-12

## Outcome

A visitor on the Projects view can filter displayed projects by technology tag.

## User story

As a portfolio visitor, I want to filter projects by technology tag so that I can quickly inspect relevant work.

## Scope

- In: tag filter UI and client-side filtering on the Projects view
- Out: backend persistence or external CMS integration

## Constraints

- Preserve VS Code theme variables and mobile drawer layout
- Ticket text stays English

## Prior decisions

- Documentation lives under docs/ and is named by feature name

## Acceptance criteria

- Given a visitor on /projects, when they select a technology tag, then only projects matching that tag are displayed
- Given a visitor with an active filter, when they clear the filter, then all projects are displayed again

## Definition of Done

Follow the Portfolio development loop: tests, typecheck, build, evidence, docs, independent review, pull request, CI, and merge to main. GitHub auto-merge completes low and medium risk pull requests after the required checks are green and no review requests changes. Sensitive paths still need a human merge.
```

## Sample Tarea

Work type: `Tarea`  
Summary: `PF-1 — Replicate the khhub development workflow`  
Label: `pf-1`

```
**Jira key:** PF-1

## Outcome

Portfolio runs the same agent operating system, CI gates, review gate, auto-merge, Jira key check, and release notes pipeline as khhub, adapted to the portfolio stack.

## Scope

- In: CI jobs, governance workflows, policy scripts, Agent OS files, minimal docs, scaffold tests
- Out: toolchain migration to Vite+, Node 26, or TypeScript 7

## Constraints

- Process, CI, docs, and scaffold tests only
- Ticket text stays English

## Prior decisions

- The only ticket id is the Jira key (PF-N)
- main is the single long-lived default branch

## Acceptance criteria

- Given a pull request targeting main, when CI runs, then Run Tests & Coverage, Typecheck, Build, and No failing reviews report status
- Given a pull request touching sensitive paths, when merge-policy evaluates it, then auto-merge is disabled and CODEOWNERS review is required

## Definition of Done

Follow the Portfolio development loop: tests, typecheck, build, evidence, docs, independent review, pull request, CI, and merge to main. GitHub auto-merge completes low and medium risk pull requests after the required checks are green and no review requests changes. Sensitive paths still need a human merge.
```
