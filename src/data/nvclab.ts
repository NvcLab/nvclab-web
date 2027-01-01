export type ProductKey = 'hubsupports' | 'gamehub' | 'idwick' | 'docs';
export type ProductStatus = 'live';
export type ProductDeployment = 'hosted' | 'self-hosted';
export type OpenSourceRepoKey =
  | 'idwick'
  | 'nvclab-docs'
  | 'nvclab-issues'
  | 'nvclab-web'
  | 'docker-skills';

export interface ProductMeta {
  id: ProductKey;
  name: string;
  url: string;
  docsUrl?: string;
  repoUrl?: string;
  displayHost: string;
  avatar?: string;
  status: ProductStatus;
  version: string;
  runtime: string;
  deployment: ProductDeployment;
}

export interface OpenSourceRepoMeta {
  key: OpenSourceRepoKey;
  name: string;
  fullName: string;
  url: string;
  cloneUrl: string;
  license: string;
  tags: string[];
}

export const EXTERNAL_LINKS = {
  github: 'https://github.com/NvcLab',
  issues: 'https://github.com/NvcLab/nvclab-issues',
  status: 'https://status.nvclab.com',
  docs: 'https://docs.nvclab.com',
  idwickDocs: 'https://docs.nvclab.com/idwick',
  supportBot: 'https://t.me/HubSupportsBot',
  security: 'https://github.com/NvcLab/nvclab-web/blob/main/SECURITY.md',
} as const;

export const LIVE_PRODUCTS: ProductMeta[] = [
  {
    id: 'hubsupports',
    name: 'HubSupports',
    url: 'https://hs.nvclab.com/miniapp/',
    displayHost: 'hs.nvclab.com',
    avatar: '/brand/hubsupports.svg',
    status: 'live',
    version: 'Production',
    runtime: 'Telegram Bot + Web',
    deployment: 'hosted',
  },
  {
    id: 'gamehub',
    name: 'GameHub',
    url: 'https://gamehub.nvclab.com',
    displayHost: 'gamehub.nvclab.com',
    avatar: '/brand/gamehub.svg',
    status: 'live',
    version: 'Production',
    runtime: '14 Web Games · PvP',
    deployment: 'hosted',
  },
  {
    id: 'idwick',
    name: 'idwick',
    url: 'https://idwick.nvclab.com',
    docsUrl: 'https://docs.nvclab.com/idwick',
    repoUrl: 'https://github.com/NvcLab/idwick',
    displayHost: 'idwick.nvclab.com',
    avatar: '/brand/idwick.svg',
    status: 'live',
    version: 'v1.1.0',
    runtime: 'Rust · ~18 MB RAM',
    deployment: 'self-hosted',
  },
  {
    id: 'docs',
    name: 'NvcLab Docs',
    url: 'https://docs.nvclab.com',
    repoUrl: 'https://github.com/NvcLab/nvclab-docs',
    displayHost: 'docs.nvclab.com',
    avatar: '/brand/nvclab.svg',
    status: 'live',
    version: 'Multi-project',
    runtime: 'Astro · llms.txt',
    deployment: 'hosted',
  },
];

export const OPEN_SOURCE_REPOS: OpenSourceRepoMeta[] = [
  {
    key: 'idwick',
    name: 'idwick',
    fullName: 'NvcLab/idwick',
    url: 'https://github.com/NvcLab/idwick',
    cloneUrl: 'git clone https://github.com/NvcLab/idwick.git',
    license: 'MPL-2.0',
    tags: ['Rust', 'OIDC', 'Self-hosted'],
  },
  {
    key: 'nvclab-docs',
    name: 'nvclab-docs',
    fullName: 'NvcLab/nvclab-docs',
    url: 'https://github.com/NvcLab/nvclab-docs',
    cloneUrl: 'git clone https://github.com/NvcLab/nvclab-docs.git',
    license: 'MIT',
    tags: ['Astro', 'Docs', 'llms.txt'],
  },
  {
    key: 'nvclab-issues',
    name: 'nvclab-issues',
    fullName: 'NvcLab/nvclab-issues',
    url: 'https://github.com/NvcLab/nvclab-issues',
    cloneUrl: 'git clone https://github.com/NvcLab/nvclab-issues.git',
    license: 'Public',
    tags: ['Tracker', 'Roadmap'],
  },
  {
    key: 'nvclab-web',
    name: 'nvclab-web',
    fullName: 'NvcLab/nvclab-web',
    url: 'https://github.com/NvcLab/nvclab-web',
    cloneUrl: 'git clone https://github.com/NvcLab/nvclab-web.git',
    license: 'MIT',
    tags: ['React', 'TypeScript', 'Go'],
  },
  {
    key: 'docker-skills',
    name: 'docker-skills',
    fullName: 'NvcLab/docker-skills',
    url: 'https://github.com/NvcLab/docker-skills',
    cloneUrl: 'git clone https://github.com/NvcLab/docker-skills.git',
    license: 'MIT',
    tags: ['Docker', 'BuildKit'],
  },
];
