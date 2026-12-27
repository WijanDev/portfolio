export const UNPADDED_JIRA_KEY: RegExp;
export const DEPENDABOT_AUTHOR: string;

export function hasUnpaddedJiraKey(text: unknown): boolean;
export function checkJiraKey(input: {
  title?: string;
  commits?: Array<{ message: string; parents?: string[] }>;
  author?: string;
}): { ok: boolean; errors: string[] };
export function parseGitLog(output: string): Array<{
  sha: string;
  parents: string[];
  message: string;
}>;
