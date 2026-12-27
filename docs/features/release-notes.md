# Release notes

Merged pull requests to `main` automatically generate GitHub Release notes.

## What generates the notes

| Piece | Role |
| --- | --- |
| [`.github/release.yml`](../../.github/release.yml) | Configures GitHub generated notes. The `What's Changed` category uses the `*` catch-all so every merged pull request appears |
| [`scripts/generate-release-notes.mjs`](../../scripts/generate-release-notes.mjs) | Accepts a pull request only when it merged to `main` and builds a preview note line |
| [`.github/workflows/release-notes.yml`](../../.github/workflows/release-notes.yml) | Runs when a pull request closes against `main`. When merged, publishes a GitHub prerelease tagged `notes-pr-<number>` using `gh release create --generate-notes` |

A pull request that closes without merging does not generate notes. A merge to a branch other than `main` does not generate notes.

Auto-merge queues merges with the repository secret `AUTO_MERGE_TOKEN`. GitHub skips `pull_request` `closed` and `push` workflow runs when a merge uses `GITHUB_TOKEN`, which would skip release notes, CI on `main`, and Sonar on `main`. For that reason, [`.github/workflows/auto-merge.yml`](../../.github/workflows/auto-merge.yml) fails when `AUTO_MERGE_TOKEN` is missing and never falls back to `GITHUB_TOKEN`.
