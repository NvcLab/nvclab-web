export type ProductKey = 'hubsupports' | 'gamehub';
export type StackDomainId = 'backend' | 'frontend' | 'infrastructure';
export type OpenSourceRepoKey = 'nvclab-web' | 'docker-skills' | 'nvclab-issues';

export interface ProductMeta {
  id: ProductKey;
  name: string;
  url: string;
  displayHost: string;
  stack: string[];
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
  { key: 'ports', value: '0' },
  { key: 'iac', value: '100%' },
] as const;

export const LIVE_PRODUCTS: ProductMeta[] = [
  {
    id: 'hubsupports',
    name: 'HubSupports',
    url: 'https://hs.nvclab.com/miniapp/',
    displayHost: 'hs.nvclab.com',
    stack: ['Python', 'FastAPI', 'aiogram 3', 'PostgreSQL 17', 'Valkey 9', 'React', 'TypeScript'],
  },
  {
    id: 'gamehub',
    name: 'GameHub',
    url: 'https://gamehub.nvclab.com',
    displayHost: 'gamehub.nvclab.com',
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS 4', 'WebSockets', 'Rust', 'FastAPI'],
  },
];

export const STACK_DOMAIN_IDS: StackDomainId[] = ['backend', 'frontend', 'infrastructure'];

export const OPEN_SOURCE_REPOS: OpenSourceRepoMeta[] = [
  {
    key: 'nvclab-web',
    name: 'nvclab-web',
    fullName: 'NVCLab/nvclab-web',
    url: 'https://github.com/NVCLab/nvclab-web',
    tags: ['React 19', 'Go', 'Distroless', 'GitHub Actions'],
  },
  {
    key: 'docker-skills',
    name: 'docker-skills',
    fullName: 'NVCLab/docker-skills',
    url: 'https://github.com/NVCLab/docker-skills',
    tags: ['Docker', 'BuildKit', 'Distroless', 'CI/CD'],
  },
  {
    key: 'nvclab-issues',
    name: 'nvclab-issues',
    fullName: 'NVCLab/nvclab-issues',
    url: 'https://github.com/NVCLab/nvclab-issues',
    tags: ['Roadmap', 'Issue Tracker', 'Community'],
  },
];
