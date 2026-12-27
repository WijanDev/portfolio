// @vitest-environment node
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import {
  checkJiraKey,
  hasUnpaddedJiraKey,
} from '../../scripts/check-jira-key.mjs';

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '../..');

function readRepoFile(relativePath: string): string {
  return readFileSync(join(repoRoot, relativePath), 'utf8');
}

describe('Jira key check (PF-N)', () => {
  it('accepts an unpadded PF-N key and rejects a missing, padded, or lowercase key', () => {
    expect(hasUnpaddedJiraKey('PF-1 — Replicate khhub workflow')).toBe(true);
    expect(hasUnpaddedJiraKey('PF-42 — Update projects')).toBe(true);
    expect(hasUnpaddedJiraKey('Replicate khhub workflow')).toBe(false);
    expect(hasUnpaddedJiraKey('PF-001 — padded id')).toBe(false);
    expect(hasUnpaddedJiraKey('pf-1 — lowercase')).toBe(false);
    expect(hasUnpaddedJiraKey('KH-50 — wrong project')).toBe(false);
  });

  it('passes when the pull request title and every non-merge commit have a PF-N key', () => {
    const result = checkJiraKey({
      title: 'PF-1 — Replicate khhub workflow',
      commits: [
        { message: 'PF-1 — Add CI and governance workflows', parents: ['aaa'] },
        { message: 'PF-1 — Add scaffold tests', parents: ['bbb'] },
      ],
    });

    expect(result.ok).toBe(true);
  });

  it('fails when the pull request title has no Jira key', () => {
    const result = checkJiraKey({
      title: 'Replicate khhub workflow',
      commits: [{ message: 'PF-1 — Add CI and governance workflows', parents: ['aaa'] }],
    });

    expect(result.ok).toBe(false);
    expect(result.errors.join('\n')).toMatch(/pull request title/i);
  });

  it('fails when a commit message has no Jira key', () => {
    const result = checkJiraKey({
      title: 'PF-1 — Replicate khhub workflow',
      commits: [
        { message: 'PF-1 — Add CI and governance workflows', parents: ['aaa'] },
        { message: 'Fix typo', parents: ['bbb'] },
      ],
    });

    expect(result.ok).toBe(false);
    expect(result.errors.join('\n')).toMatch(/commit message/i);
  });

  it('fails a padded PF-001 key and skips merge commits', () => {
    const padded = checkJiraKey({
      title: 'PF-001 — padded title',
      commits: [{ message: 'PF-001 — padded commit', parents: ['aaa'] }],
    });
    const mergeOnlyGap = checkJiraKey({
      title: 'PF-1 — Replicate khhub workflow',
      commits: [
        { message: 'PF-1 — Add CI and governance workflows', parents: ['aaa'] },
        { message: 'Merge branch main into feature branch', parents: ['aaa', 'bbb'] },
      ],
    });

    expect(padded.ok).toBe(false);
    expect(mergeOnlyGap.ok).toBe(true);
  });

  it('passes a Dependabot pull request that has no Jira key', () => {
    const result = checkJiraKey({
      title: 'Bump the npm-minor-and-patch group across 1 directory with 3 updates',
      author: 'dependabot[bot]',
      commits: [
        {
          message: 'Bump the npm-minor-and-patch group across 1 directory with 3 updates',
          parents: ['aaa'],
        },
      ],
    });

    expect(result.ok).toBe(true);
    expect(result.errors).toEqual([]);
  });

  it('still fails a human or other bot pull request that has no Jira key', () => {
    const human = checkJiraKey({
      title: 'Bump a dependency',
      author: 'WijanDev',
      commits: [{ message: 'Bump a dependency', parents: ['aaa'] }],
    });
    const otherBot = checkJiraKey({
      title: 'Bump a dependency',
      author: 'github-actions[bot]',
      commits: [{ message: 'Bump a dependency', parents: ['aaa'] }],
    });
    const missingAuthor = checkJiraKey({
      title: 'Bump a dependency',
      commits: [{ message: 'Bump a dependency', parents: ['aaa'] }],
    });

    expect(human.ok).toBe(false);
    expect(otherBot.ok).toBe(false);
    expect(missingAuthor.ok).toBe(false);
  });

  it('adds a pull request check that re-runs when the title is edited and is not yet required', () => {
    const workflow = readRepoFile('.github/workflows/jira-key.yml');
    const ruleset = readRepoFile('.github/rulesets/development-shield.json');
    const mergePolicy = readRepoFile('scripts/merge-policy.mjs');

    expect(workflow).toMatch(/name: Jira key/);
    expect(workflow).toMatch(/pull_request:/);
    expect(workflow).toMatch(/edited/);
    expect(workflow).toMatch(/check-jira-key\.mjs/);
    expect(workflow).toMatch(/github\.event\.pull_request\.title/);
    expect(workflow).toMatch(/PR_AUTHOR:\s*\$\{\{\s*github\.event\.pull_request\.user\.login\s*\}\}/);
    expect(workflow).not.toMatch(/github\.actor/);
    expect(ruleset).not.toMatch(/Jira key/);
    expect(mergePolicy).not.toMatch(/Jira key/);
  });

  it('documents that Jira key is advisory until PF exists and Dependabot is exempt', () => {
    const docs = readRepoFile('docs/features/jira-status-automation.md');

    expect(docs).toMatch(/GitHub Free does not autolink/);
    expect(docs).toMatch(/PF-N/);
    expect(docs).toMatch(/dependabot\[bot\]/);
    expect(docs).toMatch(/until project `PF` is created/i);
  });
});
