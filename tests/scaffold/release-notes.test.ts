// @vitest-environment node
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import {
  RELEASE_CONFIG_PATH,
  generateReleaseNotes,
  releaseTagForPullRequest,
  shouldGenerateReleaseNotes,
} from '../../scripts/generate-release-notes.mjs';

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '../..');

function readRepoFile(relativePath: string): string {
  return readFileSync(join(repoRoot, relativePath), 'utf8');
}

const mergedToMain = {
  merged: true,
  baseRef: 'main',
  number: 20,
  title: 'PF-1 — Replicate khhub workflow',
  author: 'WijanDev',
  htmlUrl: 'https://github.com/WijanDev/portfolio/pull/20',
};

describe('release notes from pull requests merged to main', () => {
  it('generates release notes from a pull request that merges to main', () => {
    expect(shouldGenerateReleaseNotes(mergedToMain)).toBe(true);

    const notes = generateReleaseNotes(mergedToMain);
    expect(notes).toMatch(/What's Changed/i);
    expect(notes).toMatch(/PF-1/);
    expect(notes).toMatch(/#20/);
    expect(notes).toMatch(/WijanDev/);
    expect(releaseTagForPullRequest(20)).toBe('notes-pr-20');
  });

  it('does not generate release notes when the pull request closes without merging', () => {
    const closed = { ...mergedToMain, merged: false };

    expect(shouldGenerateReleaseNotes(closed)).toBe(false);
    expect(() => generateReleaseNotes(closed)).toThrow(/merge/i);
  });

  it('does not generate release notes when the pull request merges to a branch other than main', () => {
    const otherBase = { ...mergedToMain, baseRef: 'production' };

    expect(shouldGenerateReleaseNotes(otherBase)).toBe(false);
    expect(() => generateReleaseNotes(otherBase)).toThrow(/main/i);
  });

  it('keeps GitHub release-note config and a workflow that generates notes on merge to main', () => {
    expect(existsSync(join(repoRoot, RELEASE_CONFIG_PATH))).toBe(true);
    expect(existsSync(join(repoRoot, '.github/workflows/release-notes.yml'))).toBe(true);

    const config = readRepoFile(RELEASE_CONFIG_PATH);
    const workflow = readRepoFile('.github/workflows/release-notes.yml');

    expect(config).toMatch(/changelog:/);
    expect(config).toMatch(/['"]\*['"]/);
    expect(workflow).toMatch(/pull_request:/);
    expect(workflow).toMatch(/closed/);
    expect(workflow).toMatch(/notes-pr-\$\{PR_NUMBER\}/);
    expect(workflow).toMatch(/generate-release-notes\.mjs/);
    expect(workflow).toMatch(/main/);
  });

  it('documents that merged pull requests to main are the source of release notes', () => {
    const docs = readRepoFile('docs/features/release-notes.md');
    const index = readRepoFile('docs/docs.md');

    expect(docs).toMatch(/notes-pr-<number>/);
    expect(docs).toMatch(/merged? to `main`/i);
    expect(index).toMatch(/release-notes\.md/);
  });
});
