export type ProductKey = 'hubsupports' | 'gamehub';
export type OpenSourceRepoKey = 'idwick' | 'nvclab-issues' | 'nvclab-web' | 'docker-skills';

export interface ProductMeta {
  id: ProductKey;
  name: string;
  url: string;
  displayHost: string;
  avatar: string;
  accent: 'emerald' | 'indigo';
}

export interface OpenSourceRepoMeta {
  key: OpenSourceRepoKey;
  name: string;
  fullName: string;
  url: string;
  tags: string[];
}

export const HERO_METRICS = [
  { key: 'platforms', value: '2' },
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
  },
  {
    id: 'gamehub',
    name: 'GameHub',
    url: 'https://gamehub.nvclab.com',
    displayHost: 'gamehub.nvclab.com',
    avatar: '/brand/gamehub.svg',
    accent: 'indigo',
  },
];

export const OPEN_SOURCE_REPOS: OpenSourceRepoMeta[] = [
  {
    key: 'idwick',
    name: 'idwick',
    fullName: 'NVCLab/idwick',
    url: 'https://github.com/NVCLab/idwick',
    tags: ['Rust', 'OIDC', 'Headless', 'MPL-2.0'],
  },
  {
    key: 'nvclab-issues',
    name: 'nvclab-issues',
    fullName: 'NVCLab/nvclab-issues',
    url: 'https://github.com/NVCLab/nvclab-issues',
    tags: ['Roadmap', 'Feedback', 'Community'],
  },
  {
    key: 'nvclab-web',
    name: 'nvclab-web',
    fullName: 'NVCLab/nvclab-web',
    url: 'https://github.com/NVCLab/nvclab-web',
    tags: ['React', 'TypeScript', 'shadcn/ui'],
  },
  {
    key: 'docker-skills',
    name: 'docker-skills',
    fullName: 'NVCLab/docker-skills',
    url: 'https://github.com/NVCLab/docker-skills',
    tags: ['Docker', 'Guides', 'Open Source'],
  },
];
