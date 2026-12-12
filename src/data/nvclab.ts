export interface ProductItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  url: string;
  displayHost: string;
  status: 'Production';
  category: string;
  highlights: string[];
  stack: string[];
}

export interface StackDomain {
  id: 'backend' | 'frontend' | 'infrastructure';
  label: string;
  summary: string;
  items: {
    name: string;
    role: string;
  }[];
}

export interface OpenSourceRepo {
  name: string;
  fullName: string;
  url: string;
  description: string;
  tags: string[];
}

export const HERO_METRICS = [
  { value: '2', label: 'Live Production Platforms' },
  { value: '14', label: 'Instant Browser Games' },
  { value: '0', label: 'Open Public Host Ports' },
  { value: '100%', label: 'Declarative Ansible IaC' },
] as const;

export const LIVE_PRODUCTS: ProductItem[] = [
  {
    id: 'hubsupports',
    name: 'HubSupports',
    tagline: 'Multi-Tenant Telegram Support Platform',
    description:
      'Combines automated client support bots, a real-time operator web dashboard, and an integrated Telegram Mini App backed by isolated async workers and per-tenant routing.',
    url: 'https://hs.nvclab.com/miniapp/',
    displayHost: 'hs.nvclab.com',
    status: 'Production',
    category: 'Telegram Ecosystem',
    highlights: [
      'Multi-tenant bot routing with aiogram 3 & webhooks',
      'Operator web dashboard + native Telegram Mini App',
      'ARQ background workers with Valkey 9 & PostgreSQL 17',
      'Zero-downtime blue/green proxy & dedicated Cloudflare Tunnel',
    ],
    stack: ['Python', 'FastAPI', 'aiogram 3', 'PostgreSQL 17', 'Valkey 9', 'React', 'TypeScript'],
  },
  {
    id: 'gamehub',
    name: 'GameHub',
    tagline: 'Ad-Free Modular Browser Gaming Platform',
    description:
      'A fast, distraction-free gaming platform shipping 14 instant games, real-time WebSocket PvP rooms, cloud save synchronization, and a 4-tier adaptive Canvas & SVG graphics engine.',
    url: 'https://gamehub.nvclab.com',
    displayHost: 'gamehub.nvclab.com',
    status: 'Production',
    category: 'Real-Time Web',
    highlights: [
      '14 instant games with zero ads and sub-second startup',
      'Real-time WebSocket PvP matchmaking & state sync',
      'Rust-compiled native engine module + async Python API',
      '4-tier adaptive rendering across desktop & mobile GPUs',
    ],
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS 4', 'WebSockets', 'Rust', 'FastAPI'],
  },
];

export const STACK_DOMAINS: StackDomain[] = [
  {
    id: 'backend',
    label: 'Backend & Data',
    summary:
      'Async-first APIs, background job pipelines, real-time WebSocket engines, and strictly isolated per-app database roles.',
    items: [
      { name: 'Python & FastAPI', role: 'Async REST & WebSocket application services' },
      { name: 'async SQLAlchemy 2', role: 'Typed ORM & Alembic schema migrations' },
      { name: 'PostgreSQL 17 (pgvector)', role: 'Shared cluster with isolated DB roles & subnets' },
      { name: 'Valkey 9', role: 'Per-service ACL caching & ARQ worker queues' },
      { name: 'aiogram 3', role: 'Webhook-driven multi-tenant Telegram bots' },
      { name: 'Go & Rust', role: 'Minimal static servers & high-throughput engine modules' },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend & UX',
    summary:
      'Accessible, dark-first interfaces with zero layout shift, strict TypeScript contracts, and responsive graphics.',
    items: [
      { name: 'React 19 & TypeScript', role: 'Strict typed component architecture' },
      { name: 'Vite', role: 'Fast ES-module bundling & immutable asset hashing' },
      { name: 'Tailwind CSS 4', role: 'Design tokens & compositor-friendly styling' },
      { name: 'shadcn/ui', role: 'Accessible Radix-based UI primitives' },
      { name: 'Canvas & SVG', role: 'Multi-tier adaptive 2D rendering engine' },
      { name: 'Telegram Mini Apps', role: 'Native in-Telegram web experiences' },
    ],
  },
  {
    id: 'infrastructure',
    label: 'Infrastructure & Security',
    summary:
      'Declarative single-host production lab engineered with defense-in-depth, zero exposed ports, and verified off-site backups.',
    items: [
      { name: 'Declarative Ansible', role: 'Reproducible host hardening & stack provisioning' },
      { name: 'Distroless & Non-Root Docker', role: 'read_only: true, cap_drop: [ALL], UID 10001/65532' },
      { name: 'Cloudflare Tunnels', role: 'Zero public inbound ports with per-app egress' },
      { name: 'GitHub Actions → GHCR', role: 'Digest-pinned releases, SBOM & SLSA provenance' },
      { name: 'Restic → Cloudflare R2', role: 'Encrypted daily backups with automated restore checks' },
      { name: 'Tailscale & Observability', role: 'Private mesh admin portal + Better Stack uptime' },
    ],
  },
];

export const OPEN_SOURCE_REPOS: OpenSourceRepo[] = [
  {
    name: 'nvclab-web',
    fullName: 'NVCLab/nvclab-web',
    url: 'https://github.com/NVCLab/nvclab-web',
    description:
      'This site — React 19 + shadcn/ui served by a zero-dependency Go binary inside a Distroless non-root container with SBOM & provenance.',
    tags: ['React 19', 'Go', 'Distroless', 'GitHub Actions'],
  },
  {
    name: 'docker-skills',
    fullName: 'NVCLab/docker-skills',
    url: 'https://github.com/NVCLab/docker-skills',
    description:
      'Modular engineering skills covering BuildKit Dockerfiles, multi-stage Distroless hardening, BuildKit secrets/caching, and OCI CI/CD.',
    tags: ['Docker', 'BuildKit', 'Distroless', 'CI/CD'],
  },
  {
    name: 'nvclab-issues',
    fullName: 'NVCLab/nvclab-issues',
    url: 'https://github.com/NVCLab/nvclab-issues',
    description:
      'Unified public issue tracker, roadmap, bug reports, and game ideas across HubSupports, GameHub, and NvcLab infrastructure.',
    tags: ['Roadmap', 'Issue Tracker', 'Community'],
  },
];
