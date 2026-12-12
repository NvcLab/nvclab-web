import { ArrowRight, Cloud, Database, HardDrive, Lock, ShieldCheck } from 'lucide-react';

const NODES = [
  {
    icon: Cloud,
    title: 'Cloudflare Edge',
    detail: 'TLS 1.3 · WAF · DDoS',
    accent: 'text-sky-400 border-sky-500/25 bg-sky-500/10',
  },
  {
    icon: Lock,
    title: 'Dedicated Tunnel',
    detail: 'Zero open host ports',
    accent: 'text-emerald-400 border-emerald-500/25 bg-emerald-500/10',
  },
  {
    icon: ShieldCheck,
    title: 'Hardened Runtime',
    detail: 'Distroless · read_only · UID 10001',
    accent: 'text-violet-400 border-violet-500/25 bg-violet-500/10',
  },
  {
    icon: Database,
    title: 'Isolated Data Tier',
    detail: 'PostgreSQL 17 · Valkey 9 ACLs',
    accent: 'text-amber-400 border-amber-500/25 bg-amber-500/10',
  },
  {
    icon: HardDrive,
    title: 'Off-Site Backups',
    detail: 'Encrypted Restic → R2',
    accent: 'text-rose-400 border-rose-500/25 bg-rose-500/10',
  },
] as const;

export function ArchitectureDiagram() {
  return (
    <div className="rounded-xl border border-border/80 bg-card/60 p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-emerald-400">
            Zero-Port Production Topology
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Every public product runs in an isolated subnet with its own tunnel connector and read-only container filesystem.
          </p>
        </div>
        <span
          className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-xs text-emerald-300"
          translate="no"
        >
          Ansible · Docker Compose
        </span>
      </div>

      <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {NODES.map((node, index) => {
          const Icon = node.icon;
          return (
            <li
              key={node.title}
              className="relative flex flex-col gap-2 rounded-lg border border-border/70 bg-background/70 p-3.5"
            >
              <div className="flex items-center justify-between">
                <span
                  className={`inline-flex size-8 items-center justify-center rounded-md border ${node.accent}`}
                >
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                {index < NODES.length - 1 && (
                  <ArrowRight
                    className="hidden size-4 text-muted-foreground/50 lg:block"
                    aria-hidden="true"
                  />
                )}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-foreground">{node.title}</p>
                <p className="mt-0.5 font-mono text-xs text-muted-foreground">{node.detail}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
