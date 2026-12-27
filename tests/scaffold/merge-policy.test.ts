// @vitest-environment node
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import {
  REQUIRED_CHECKS,
  SENSITIVE_PATTERNS,
  canCompleteAutoMerge,
  canQueueAutoMerge,
  developmentShieldRuleset,
  hasFailingReview,
  matchesSensitivePattern,
  pathsFromPullRequestFiles,
  renderCodeowners,
} from '../../scripts/merge-policy.mjs';

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '../..');

function readRepoFile(relativePath: string): string {
  return readFileSync(join(repoRoot, relativePath), 'utf8');
}

const greenChecks = REQUIRED_CHECKS.map((name) => ({
  name,
  conclusion: 'success' as const,
}));

describe('merge policy and development shield', () => {
  it('requires the portfolio CI and review checks and does not require Jira key yet', () => {
    expect(REQUIRED_CHECKS).toEqual([
      'Run Tests & Coverage',
      'SonarCloud Code Analysis',
      'Typecheck',
      'Build',
      'No failing reviews',
    ]);
    expect(REQUIRED_CHECKS).not.toContain('Jira key');
  });

  it('queues auto-merge for a low or medium risk pull request', () => {
    const decision = canQueueAutoMerge({
      files: ['docs/docs.md', 'src/routes/projects.tsx'],
      reviews: [],
    });

    expect(decision.autoMerge).toBe(true);
  });

  it('completes auto-merge only when required checks are green and no review requests changes', () => {
    const decision = canCompleteAutoMerge({
      files: ['src/components/ProjectComponent.tsx'],
      reviews: [
        {
          user: { login: 'reviewer' },
          state: 'COMMENTED',
          submitted_at: '2026-12-27T00:00:00Z',
        },
      ],
      checks: greenChecks,
    });

    expect(decision.autoMerge).toBe(true);
    expect(decision.reason).toMatch(/green/i);
  });

  it('does not complete auto-merge while a required check is missing or failing', () => {
    const missingBuild = canCompleteAutoMerge({
      files: ['README.md'],
      reviews: [],
      checks: greenChecks.filter((check) => check.name !== 'Build'),
    });
    const failingTypecheck = canCompleteAutoMerge({
      files: ['README.md'],
      reviews: [],
      checks: greenChecks.map((check) =>
        check.name === 'Typecheck' ? { ...check, conclusion: 'failure' } : check,
      ),
    });

    expect(missingBuild.autoMerge).toBe(false);
    expect(failingTypecheck.autoMerge).toBe(false);
  });

  it('blocks on a review that requests changes and accepts a later approval from that user', () => {
    const reviews = [
      {
        user: { login: 'reviewer' },
        state: 'CHANGES_REQUESTED',
        submitted_at: '2026-12-27T00:00:00Z',
      },
    ];

    expect(hasFailingReview(reviews)).toBe(true);
    expect(
      canCompleteAutoMerge({
        files: ['README.md'],
        reviews,
        checks: greenChecks,
      }).autoMerge,
    ).toBe(false);

    expect(
      hasFailingReview([
        ...reviews,
        {
          user: { login: 'reviewer' },
          state: 'APPROVED',
          submitted_at: '2026-12-27T01:00:00Z',
        },
      ]),
    ).toBe(false);
  });

  it('keeps blocking when a comment follows a request for changes', () => {
    const reviews = [
      {
        user: { login: 'reviewer' },
        state: 'CHANGES_REQUESTED',
        submitted_at: '2026-12-27T00:00:00Z',
      },
      {
        user: { login: 'reviewer' },
        state: 'COMMENTED',
        submitted_at: '2026-12-27T02:00:00Z',
      },
    ];

    expect(hasFailingReview(reviews)).toBe(true);
    expect(canQueueAutoMerge({ files: ['README.md'], reviews }).autoMerge).toBe(false);
  });

  it('does not queue a draft, even when the required checks are green', () => {
    expect(canQueueAutoMerge({ files: ['README.md'], reviews: [], draft: true }).autoMerge).toBe(
      false,
    );
    expect(
      canCompleteAutoMerge({
        files: ['README.md'],
        reviews: [],
        checks: greenChecks,
        draft: true,
      }).autoMerge,
    ).toBe(false);
  });

  it('treats a rename away from a sensitive path as sensitive', () => {
    const paths = pathsFromPullRequestFiles([
      [
        {
          filename: 'src/lib/email-helper.ts',
          previous_filename: 'src/server/email-service.ts',
        },
      ],
    ]);

    expect(paths).toEqual(['src/lib/email-helper.ts', 'src/server/email-service.ts']);
    expect(canQueueAutoMerge({ files: paths, reviews: [] }).autoMerge).toBe(false);
  });

  it('ignores dismissed, commented, and pending reviews', () => {
    expect(
      hasFailingReview([
        { user: { login: 'a' }, state: 'DISMISSED', submitted_at: '2026-12-27T00:00:00Z' },
        { user: { login: 'b' }, state: 'COMMENTED', submitted_at: '2026-12-27T00:00:00Z' },
        { user: { login: 'c' }, state: 'PENDING', submitted_at: '2026-12-27T00:00:00Z' },
      ]),
    ).toBe(false);
  });

  it.each([
    ['src/server/send-email.ts', 'server and email delivery'],
    ['src/server/email-service.ts', 'server and email delivery'],
    ['.github/workflows/ci.yml', 'CI workflows'],
    ['.agents/skills/synchronize/SKILL.md', 'agent permissions and branch rules'],
    ['AGENTS.md', 'agent permissions and branch rules'],
    ['.cursor/rules/development-loop.mdc', 'agent permissions and branch rules'],
    ['.github/CODEOWNERS', 'agent permissions and branch rules'],
    ['.github/rulesets/development-shield.json', 'agent permissions and branch rules'],
    ['scripts/merge-policy.mjs', 'agent permissions and branch rules'],
    ['scripts/apply-development-shield.mjs', 'agent permissions and branch rules'],
    ['vite.config.ts', 'build and runtime config'],
  ])('keeps %s on a human merge (%s)', (file, category) => {
    expect(matchesSensitivePattern(file)?.category).toBe(category);
    expect(canQueueAutoMerge({ files: [file], reviews: [] }).autoMerge).toBe(false);
    expect(
      canCompleteAutoMerge({ files: [file], reviews: [], checks: greenChecks }).autoMerge,
    ).toBe(false);
  });

  it('does not treat ordinary UI routes, components, or package.json as sensitive', () => {
    expect(matchesSensitivePattern('src/routes/projects.tsx')).toBeNull();
    expect(matchesSensitivePattern('src/components/Sidebar.tsx')).toBeNull();
    expect(matchesSensitivePattern('docs/docs.md')).toBeNull();
    expect(matchesSensitivePattern('package.json')).toBeNull();
  });

  it('writes CODEOWNERS from the same sensitive patterns', () => {
    expect(SENSITIVE_PATTERNS.length).toBeGreaterThan(0);
    expect(readRepoFile('.github/CODEOWNERS')).toBe(renderCodeowners());
    for (const rule of SENSITIVE_PATTERNS) {
      expect(readRepoFile('.github/CODEOWNERS')).toContain(`${rule.pattern} @WijanDev`);
    }
  });

  it('encodes the strict ruleset with no bypass actors', () => {
    const ruleset = developmentShieldRuleset();
    const file = JSON.parse(readRepoFile('.github/rulesets/development-shield.json'));

    expect(file).toEqual(ruleset);
    expect(ruleset.bypass_actors).toEqual([]);
    expect(ruleset.enforcement).toBe('active');
    expect(ruleset.conditions.ref_name.include).toEqual(['~DEFAULT_BRANCH']);

    const pullRequest = ruleset.rules.find((rule) => rule.type === 'pull_request');
    expect(pullRequest?.parameters?.dismiss_stale_reviews_on_push).toBe(true);
    expect(pullRequest?.parameters?.require_code_owner_review).toBe(true);
    expect(pullRequest?.parameters?.required_approving_review_count).toBe(0);

    const checks = ruleset.rules.find((rule) => rule.type === 'required_status_checks');
    const contexts = (
      checks?.parameters?.required_status_checks as Array<{ context: string }>
    ).map((check) => check.context);
    expect(contexts).toEqual(REQUIRED_CHECKS);
  });

  it('wires CI, review gate, and auto-merge without bypassing rules', () => {
    const ci = readRepoFile('.github/workflows/ci.yml');
    const reviewGate = readRepoFile('.github/workflows/review-gate.yml');
    const autoMerge = readRepoFile('.github/workflows/auto-merge.yml');
    const enabler = readRepoFile('scripts/enable-auto-merge.mjs');
    const checkReviews = readRepoFile('scripts/check-reviews.mjs');

    expect(ci).toMatch(/name: Typecheck/);
    expect(ci).toMatch(/generate-route-tree\.mjs/);
    expect(ci).toMatch(/npm run typecheck/);
    expect(ci).toMatch(/name: Build/);
    expect(ci).toMatch(/npm run build/);
    expect(reviewGate).toMatch(/name: No failing reviews/);
    expect(autoMerge).toMatch(/enable-auto-merge\.mjs/);
    expect(enabler).not.toMatch(/--admin/);
    expect(autoMerge).not.toMatch(/--admin/);
    expect(enabler).toMatch(/pathsFromPullRequestFiles/);
    expect(enabler).toMatch(/--paginate/);
    expect(enabler).toMatch(/--slurp/);
    expect(enabler).toMatch(/maxBuffer:\s*20 \* 1024 \* 1024/);
    expect(checkReviews).toMatch(/--paginate/);
    expect(checkReviews).toMatch(/--slurp/);
  });

  it('tells agents that GitHub auto-merges only the low and medium risk path', () => {
    const agents = readRepoFile('AGENTS.md');
    const gitFlow = readRepoFile('.agents/git-flow.md');
    const workflow = readRepoFile('.agents/workflow.md');
    const synchronize = readRepoFile('.agents/skills/synchronize/SKILL.md');

    for (const text of [agents, gitFlow, workflow, synchronize]) {
      expect(text).toMatch(/sensitive/i);
    }

    expect(agents).toMatch(/No agent merges/);
    expect(agents).toMatch(/Nobody can bypass/);
    expect(synchronize).toMatch(/Do not run `gh pr merge`/);
  });
});
