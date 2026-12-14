export type ProductKey = 'hubsupports' | 'gamehub' | 'idwick';
export type OpenSourceRepoKey = 'idwick' | 'nvclab-issues' | 'nvclab-web' | 'docker-skills';

export interface ProductMeta {
  id: ProductKey;
  name: string;
  url: string;
  displayHost: string;
  avatar: string;
  accent: 'emerald' | 'indigo' | 'amber';
  status: 'live' | 'wip';
}

export interface OpenSourceRepoMeta {
  key: OpenSourceRepoKey;
  name: string;
  fullName: string;
  url: string;
  tags: string[];
}

export const HERO_METRICS = [
  { key: 'platforms', value: '3' },
  { key: 'games', value: '14' },
  { key: 'ads', value: '0' },
  { key: 'uptime', value: '24/7' },
] as const;

export const LIVE_PRODUCTS: ProductMeta[] = [
  {
    id: 'hubsupports',
    name: 'HubSupports',
    url: 'https://hs.nvclab.com/miniapp/',
    displayHost: 'hs.nvclab.com',
    avatar: '/brand/hubsupports.svg',
    accent: 'emerald',
    status: 'live',
  },
  {
    id: 'gamehub',
    name: 'GameHub',
    url: 'https://gamehub.nvclab.com',
    displayHost: 'gamehub.nvclab.com',
    avatar: '/brand/gamehub.svg',
    accent: 'indigo',
    status: 'live',
  },
  {
    id: 'idwick',
    name: 'idwick',
    url: 'https://idwick.nvclab.com',
    displayHost: 'idwick.nvclab.com',
    avatar: '/brand/idwick.svg',
    accent: 'amber',
    status: 'wip',
  },
];

export const OPEN_SOURCE_REPOS: OpenSourceRepoMeta[] = [
  {
    key: 'idwick',
    name: 'idwick',
    fullName: 'NvcLab/idwick',
    url: 'https://github.com/NvcLab/idwick',
    tags: ['Rust', 'OIDC', 'Headless', 'MPL-2.0'],
  },
  {
    key: 'nvclab-issues',
    name: 'nvclab-issues',
    fullName: 'NvcLab/nvclab-issues',
    url: 'https://github.com/NvcLab/nvclab-issues',
    tags: ['Roadmap', 'Feedback', 'Community'],
  },
  {
    key: 'nvclab-web',
    name: 'nvclab-web',
    fullName: 'NvcLab/nvclab-web',
    url: 'https://github.com/NvcLab/nvclab-web',
    tags: ['React', 'TypeScript', 'shadcn/ui'],
  },
  {
    key: 'docker-skills',
    name: 'docker-skills',
    fullName: 'NvcLab/docker-skills',
    url: 'https://github.com/NvcLab/docker-skills',
    tags: ['Docker', 'Guides', 'Open Source'],
  },
];
