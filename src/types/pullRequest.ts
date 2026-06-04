export type PullRequestRepo = 'NUXT' | 'CMS' | 'API';

export type PullRequestStatus =
  | 'NEEDS REVIEW'
  | 'CI FAILING'
  | 'CONFLICT'
  | 'STALE'
  | 'OPEN'
  | 'APPROVED';

export interface PullRequestOwner {
  username: string;
  initials: string;
  avatarUrl?: string;
}

export interface PullRequest {
  id: number;
  repo: PullRequestRepo;
  status: PullRequestStatus;
  reference: string;
  owner: PullRequestOwner;
  flow: string;
  title: string;
}
