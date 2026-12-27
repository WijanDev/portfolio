# Jira status automation

Portfolio tracks work items in [Jira project PF](https://wijandev.atlassian.net/projects/PF) using the standard statuses: `Por hacer`, `En curso`, `En revisión`, `Bloqueado`, and `Finalizado`. There is no separate planning status; planning uses `En curso`.

GitHub for Atlassian connects to `WijanDev/portfolio`. A branch, commit message, or pull request title that contains the unpadded Jira key (`PF-N`) links that work item. Commit messages and pull request titles use `PF-N`. Cloud `cursor/` branches may use lowercase `pf-n`. Padded ids such as `PF-001` do not link.

GitHub Actions workflow runs appear as builds on the linked work item. When a linked build fails, Jira Automation comments on the `PF` work item and leaves its status unchanged.

## Status loop

| Event | Status | Trigger |
| --- | --- | --- |
| Planning starts | En curso | The orchestrator transitions the work item. Jira Automation has no planning-start DevOps trigger |
| Implementation starts | En curso | Jira Automation **Branch created**, when the branch name contains `PF-N`. If the work item is still Por hacer, the implementer also transitions it to En curso |
| Linked pull request opens against `main` | En revisión | Jira Automation **Pull request created**, when `{{pullRequest.destinationBranch}}` is `main` |
| Linked pull request merges to `main` and `development[pullrequests].open = 0` | Finalizado | Jira Automation **Pull request merged**, when `{{pullRequest.destinationBranch}}` is `main` |
| CI fails on a linked pull request | unchanged | Jira Automation **Build failed**. Comment on work item. Do not transition |

Plan start, branch creation, and CI failure never move a work item to `Finalizado`. Agents do not mark a work item `Finalizado`; `Finalizado` is driven by the merge-to-`main` Jira Automation rule.

## Linking

Put the unpadded Jira key (`PF-N`) on:

- the branch name
- the commit message
- the pull request title

GitHub Free does not autolink Jira keys. A GitHub check named `Jira key` fails when the pull request title or a commit message has no Jira key. That check is not an autolink. It accepts an unpadded `PF-N` key and rejects a padded id such as `PF-001`. Merge commits are skipped. The check re-runs when the pull request title is edited. A pull request whose author is `dependabot[bot]` passes without a `PF-N` key. Human and other bot pull requests still need the key.

## Automation rules to configure on project `PF`

1. **PF branch created → En curso.** Trigger: Branch created. Condition: `{{branch.name}}` contains a `PF-` work item key. Action: transition to `En curso` when status is `Por hacer`.
2. **PF pull request opened → En revisión.** Trigger: Pull request created. Condition: destination branch is `main`. Action: transition to `En revisión`.
3. **PF pull request merged to main → Finalizado.** Trigger: Pull request merged. Conditions: destination branch is `main` and JQL `development[pullrequests].open = 0`. Action: transition to `Finalizado`.
4. **PF build failed → comment, status unchanged.** Trigger: Build failed. Action: comment on the work item with `{{build.name}}`, `{{build.state}}`, `{{build.url}}`, and `{{build.refs}}`, without transitioning the status. Do not store a Jira API token in GitHub secrets for this rule.

## Jira key check status

[`.github/workflows/jira-key.yml`](../../.github/workflows/jira-key.yml) runs [`scripts/check-jira-key.mjs`](../../scripts/check-jira-key.mjs) on pull requests (including title edits). It is **not** a required status check in [`.github/rulesets/development-shield.json`](../../.github/rulesets/development-shield.json) until project `PF` is created on `wijandev.atlassian.net` and a repository admin promotes `Jira key` to a required status check. `dependabot[bot]` remains exempt.
