export const TEMPLATE_PATH: string;

export function readPullRequestTemplate(repoRoot?: string): string;
export function fillPullRequestBody(input?: {
  ticket?: string;
  howToTest?: string;
  summary?: string;
  template?: string;
}): string;
export function checkPullRequestBody(body: string): { ok: boolean; errors: string[] };
