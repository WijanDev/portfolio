# Pull request template

Every pull request body follows the repository template at [`.github/pull_request_template.md`](../../.github/pull_request_template.md). GitHub populates it for browser-created pull requests once on the default branch, and agents opening pull requests through the API fill the same template.

## What the template asks for

| Section | What to fill |
| --- | --- |
| Jira ticket | The unpadded Jira key, such as `PF-1` |
| Summary | What the pull request changes |
| How to test | Commands and steps a reviewer can run |

[`scripts/fill-pull-request-body.mjs`](../../scripts/fill-pull-request-body.mjs) populates the template and validates that the body contains both a filled `PF-N` Jira ticket and non-empty `How to test` notes (no unfilled HTML comment placeholders).

## Agent loop

The synchronizer fills the pull request body from [`.github/pull_request_template.md`](../../.github/pull_request_template.md) when opening a pull request against `main`, including the Jira ticket, summary, how to test, tests run, evidence, and passing review notes. See [`.agents/skills/synchronize/SKILL.md`](../../.agents/skills/synchronize/SKILL.md) and [`.agents/git-flow.md`](../../.agents/git-flow.md).
