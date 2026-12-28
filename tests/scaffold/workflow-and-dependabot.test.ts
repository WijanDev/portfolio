// @vitest-environment node
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '../..');

function readRepoFile(relativePath: string): string {
  return readFileSync(join(repoRoot, relativePath), 'utf8');
}

describe('portfolio CI, dependabot, sonar, and agent OS contracts', () => {
  it('triggers CI on pushes to main only and on pull requests', () => {
    const ci = readRepoFile('.github/workflows/ci.yml');

    expect(ci).toMatch(/push:\n\s+branches:\n\s+- main\n\s+pull_request:/);
  });

  it('pins npm so Cloudflare Workers Builds and CI use the same installer', () => {
    const pkg = JSON.parse(readRepoFile('package.json'));

    expect(pkg.packageManager).toMatch(/^npm@11\.\d+\.\d+$/);

    const ci = readRepoFile('.github/workflows/ci.yml');
    expect(ci.match(/name: Use the pinned npm version/g)).toHaveLength(3);
  });

  it('defines the typecheck script in package.json and aligns sonar-project.properties', () => {
    const pkg = JSON.parse(readRepoFile('package.json'));
    const sonar = readRepoFile('sonar-project.properties');

    expect(pkg.scripts.typecheck).toBe('tsc --noEmit');
    expect(sonar).toMatch(/sonar\.projectKey=WijanDev_portfolio/);
    expect(sonar).toMatch(/sonar\.sources=src/);
    expect(sonar).toMatch(/sonar\.tests=tests/);
    expect(sonar).toMatch(/sonar\.css\.ignoreAtRules=/);
  });

  it('configures weekly grouped Dependabot updates for npm and github-actions', () => {
    const dependabot = readRepoFile('.github/dependabot.yml');

    expect(dependabot).toMatch(/package-ecosystem:\s*npm/);
    expect(dependabot).toMatch(/package-ecosystem:\s*github-actions/);
    expect(dependabot).toMatch(/interval:\s*weekly/);
  });

  it('ships the 4-role Agent OS with the documented fast track and no committed plans/reviews/evidence', () => {
    const rule = readRepoFile('.cursor/rules/development-loop.mdc');
    const agents = readRepoFile('AGENTS.md');
    const roles = readRepoFile('.agents/roles.md');
    const workflow = readRepoFile('.agents/workflow.md');

    for (const file of [
      'AGENTS.md',
      '.cursor/rules/development-loop.mdc',
      '.agents/README.md',
      '.agents/roles.md',
      '.agents/workflow.md',
      '.agents/git-flow.md',
      '.agents/practices.md',
      '.agents/skills/plan-feature/SKILL.md',
      '.agents/skills/write-jira-ticket/SKILL.md',
      '.agents/skills/develop-feature/SKILL.md',
      '.agents/skills/review-practices/SKILL.md',
      '.agents/skills/capture-evidence/SKILL.md',
      '.agents/skills/review-change/SKILL.md',
      '.agents/skills/sync-docs/SKILL.md',
      '.agents/skills/synchronize/SKILL.md',
      'docs/docs.md',
    ]) {
      expect(existsSync(join(repoRoot, file))).toBe(true);
    }

    expect(roles).toMatch(/Orchestrator/);
    expect(roles).toMatch(/Implementer/);
    expect(roles).toMatch(/Reviewer/);
    expect(roles).toMatch(/Synchronizer/);
    expect(roles).toMatch(/Not Composer/);
    expect(workflow).toMatch(/Fast track for trivial copy or project-data edits/i);
    expect(rule).toMatch(/Fast track/i);
    expect(agents).toMatch(/Do not commit/i);
  });
});
