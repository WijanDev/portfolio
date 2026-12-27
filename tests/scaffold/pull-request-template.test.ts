// @vitest-environment node
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import {
  TEMPLATE_PATH,
  checkPullRequestBody,
  fillPullRequestBody,
  readPullRequestTemplate,
} from '../../scripts/fill-pull-request-body.mjs';

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '../..');

function readRepoFile(relativePath: string): string {
  return readFileSync(join(repoRoot, relativePath), 'utf8');
}

describe('pull request template', () => {
  it('keeps the repository template and asks for the Jira ticket and how to test', () => {
    expect(existsSync(join(repoRoot, TEMPLATE_PATH))).toBe(true);

    const template = readPullRequestTemplate(repoRoot);
    expect(template).toMatch(/Jira ticket/i);
    expect(template).toMatch(/How to test/i);
  });

  it('fills a new pull request body from the template with the PF-N ticket and how to test', () => {
    const body = fillPullRequestBody({
      ticket: 'PF-1',
      howToTest: 'npm test && npm run typecheck && npm run build',
      summary: 'Replicate khhub development workflow in portfolio',
    });

    expect(body).toMatch(/## Jira ticket/);
    expect(body).toMatch(/PF-1/);
    expect(body).toMatch(/## How to test/);
    expect(body).toMatch(/npm test && npm run typecheck && npm run build/);
    expect(checkPullRequestBody(body).ok).toBe(true);
  });

  it('fails when the body is still the unfilled template', () => {
    const template = readRepoFile('.github/pull_request_template.md');
    const result = checkPullRequestBody(template);

    expect(result.ok).toBe(false);
    expect(result.errors.join('\n')).toMatch(/Jira ticket/i);
    expect(result.errors.join('\n')).toMatch(/how to test/i);
  });

  it('fails when the body has no Jira ticket', () => {
    const result = checkPullRequestBody(`## Jira ticket

## How to test

npm test
`);

    expect(result.ok).toBe(false);
    expect(result.errors.join('\n')).toMatch(/Jira ticket/i);
  });

  it('fails when the body has no how to test notes', () => {
    const result = checkPullRequestBody(`## Jira ticket

PF-1

## How to test

`);

    expect(result.ok).toBe(false);
    expect(result.errors.join('\n')).toMatch(/how to test/i);
  });

  it('tells the synchronizer to fill the pull request body from the repository template', () => {
    const sync = readRepoFile('.agents/skills/synchronize/SKILL.md');
    const gitFlow = readRepoFile('.agents/git-flow.md');
    const docs = readRepoFile('docs/features/pull-request-template.md');

    expect(sync).toMatch(/pull_request_template\.md/);
    expect(sync).toMatch(/Jira ticket/);
    expect(sync).toMatch(/how to test/i);
    expect(gitFlow).toMatch(/pull_request_template\.md/);
    expect(docs).toMatch(/PF-1/);
  });
});
