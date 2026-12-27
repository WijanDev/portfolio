export const RELEASE_CONFIG_PATH: string;
export const MAIN_BRANCH: string;

export function shouldGenerateReleaseNotes(input?: {
  merged?: boolean;
  baseRef?: string;
}): boolean;
export function releaseTagForPullRequest(number: number | string): string;
export function generateReleaseNotes(pullRequest?: {
  merged?: boolean | string;
  baseRef?: string;
  number?: number | string;
  title?: string;
  author?: string;
  htmlUrl?: string;
}): string;
