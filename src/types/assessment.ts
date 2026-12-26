export type BugSiteId = 'org' | 'merch' | 'assembly';

export type ViewportMode = 'desktop' | 'tablet' | 'mobile';

export type AssessmentStep =
  | 'onboarding'
  | 'assessment'
  | 'results'
  | 'github_issues'
  | 'final_report';

export interface Bug {
  id: number;
  title: string;
  siteId: BugSiteId;
  category: 'Layout / CSS' | 'Logic / Calculation' | 'Validation / State';
  description: string;
  stepsToReproduce: string[];
  expectedOutput: string;
  actualOutput: string;
  points: number;
}

export interface ToastMessage {
  id: string;
  type: 'bug_found' | 'already_found' | 'info';
  title: string;
  message: string;
  points?: number;
}

export interface CandidateInfo {
  fullName: string;
  email: string;
}

export interface GitHubIssueDraft {
  id: string;
  title: string;
  label: string;
  markdownContent: string;
  submitted: boolean;
  attachmentDataUrl?: string;
}
