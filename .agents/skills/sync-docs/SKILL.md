---
name: sync-docs
description: Update Portfolio documentation (docs/ and README.md) in the same change set so docs describe the code as it is today. Do not create a local ticket file.
---

# Sync docs

Keep documentation concise and accurate. Do not invent a second docs tree and do not create local ticket files.

## Steps

1. Review the diff and check whether routes, components, server functions, commands, CI jobs, or workflow rules changed.
2. Update [`docs/docs.md`](../../../docs/docs.md) if the architecture, routes, stack, or workflow summary changed.
3. Update the relevant file under `docs/features/` if Jira automation, the PR template, or release notes changed.
4. Update [`README.md`](../../../README.md) if setup commands, scripts, or project layout changed.
5. Verify no Jira keys were used as doc filenames and no plans, reviews, or evidence files were committed.
