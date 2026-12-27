export interface SensitivePatternRule {
  pattern: string;
  category: string;
}

export interface PullRequestReview {
  user?: { login: string } | string;
  state: string;
  submitted_at?: string;
}

export interface PullRequestCheck {
  name: string;
  conclusion: string;
}

export interface PullRequestFileEntry {
  filename: string;
  previous_filename?: string;
}

export interface AutoMergeDecision {
  autoMerge: boolean;
  reason: string;
  sensitive?: Array<{ file: string; pattern: string; category: string }>;
}

export const REQUIRED_CHECKS: string[];
export const SENSITIVE_PATTERNS: SensitivePatternRule[];

export function matchesSensitivePattern(filePath: string): SensitivePatternRule | null;
export function pathsFromPullRequestFiles(
  pages: Array<PullRequestFileEntry | string> | Array<Array<PullRequestFileEntry | string>>,
): string[];
export function hasFailingReview(reviews: PullRequestReview[]): boolean;
export function requiredChecksAreGreen(checks: PullRequestCheck[], required?: string[]): boolean;
export function canQueueAutoMerge(input: {
  files: string[];
  reviews?: PullRequestReview[];
  draft?: boolean;
}): AutoMergeDecision;
export function canCompleteAutoMerge(input: {
  files: string[];
  reviews?: PullRequestReview[];
  checks?: PullRequestCheck[];
  draft?: boolean;
  requiredChecks?: string[];
}): AutoMergeDecision;
export function renderCodeowners(): string;
export function developmentShieldRuleset(): {
  name: string;
  target: string;
  enforcement: string;
  bypass_actors: unknown[];
  conditions: { ref_name: { include: string[]; exclude: string[] } };
  rules: Array<{ type: string; parameters?: Record<string, unknown> }>;
};
