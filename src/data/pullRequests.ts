import type { PullRequest } from '../types/pullRequest';

export const pullRequests: PullRequest[] = [
  {
    id: 8842,
    repo: 'NUXT',
    status: 'NEEDS REVIEW',
    reference: '[NX-1024] #8842',
    owner: {
      username: 'j.smith',
      initials: 'JS',
      avatarUrl:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuBC_BTDr6V4mFmnTBdmUCFurpEjifQ36In8qOEMWYGpcmSz9f0kLjmohYtfiaRzdzNi_OzO50EFlSMV9wTREzf1u1nCZVWNkdZ-Etv9mZvv6U4t_i5GnSzyADRFAXq6hzPSf1GBG7s-B8sktSVKgCjC-i_AWq0MtrJaxn3O6uhDTWkaav3TcQt620Rv4JTd15w_b3I4OuG9uehK_c4485xX9ALs8wwaFue0wVs9Q_MH4QROlZyXJdvTXNh1U-kksLd3Z4iAm3SS1LU',
    },
    flow: 'feat/auth → main',
    title: 'Implement OAuth2 with PKCE flow for mobile clients',
  },
  {
    id: 7719,
    repo: 'CMS',
    status: 'CI FAILING',
    reference: '[NX-950] #7719',
    owner: {
      username: 'k.vance',
      initials: 'KV',
      avatarUrl:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuBzv7p4jQyPiP4S4djGKjG6_thDs-6sXF9SacUJNCwbrNXTHo6tAht62OGCv1zSto-LZJzWluxAZ9HwZIifRmdnwIxPXzBz-Iaq1w4FcRA3LODQIHP4FmFau-p0EzaZI3iulnjYC_knipy1QKIi9B4oC1Dsf7K-MrKpdEW_PndQ3g27lpx7_OU7stvuH0wuzZWMbiHthMZIZLRR0i_aivnDdONGhVZaBTjuIxxow1KwMW8cd0B2eIHbAcbxWTSa4j9ARo2l4uFr0Qk',
    },
    flow: 'fix/assets → staging',
    title: 'Resolve race condition in parallel asset compression',
  },
  {
    id: 8901,
    repo: 'API',
    status: 'CONFLICT',
    reference: '[NX-1102] #8901',
    owner: {
      username: 'a.chen',
      initials: 'AC',
    },
    flow: 'refactor/db → main',
    title: 'Migrate legacy user sessions to Redis cluster',
  },
  {
    id: 8812,
    repo: 'NUXT',
    status: 'STALE',
    reference: 'No Ticket #8812',
    owner: {
      username: 'j.smith',
      initials: 'JS',
    },
    flow: 'docs/api-v2 → main',
    title: 'Update internal API documentation for v2 endpoints',
  },
  {
    id: 7740,
    repo: 'CMS',
    status: 'NEEDS REVIEW',
    reference: '[NX-988] #7740',
    owner: {
      username: 'k.vance',
      initials: 'KV',
    },
    flow: 'feat/editor → staging',
    title: 'Rich text editor integration for blog posts',
  },
  {
    id: 8910,
    repo: 'API',
    status: 'OPEN',
    reference: '[NX-1105] #8910',
    owner: {
      username: 'a.chen',
      initials: 'AC',
    },
    flow: 'fix/cors → main',
    title: 'Fix CORS issues on staging environment',
  },
  {
    id: 8850,
    repo: 'NUXT',
    status: 'APPROVED',
    reference: '- #8850',
    owner: {
      username: 'j.smith',
      initials: 'JS',
    },
    flow: 'chore/deps → main',
    title: 'Update dependencies and security patches',
  },
];
