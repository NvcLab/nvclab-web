import { ArrowRight, Cloud, Database, HardDrive, Lock, ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const NODE_META = [
  {
    key: 'edge',
    icon: Cloud,
    accent: 'text-sky-400 border-sky-500/25 bg-sky-500/10',
  },
  {
    key: 'tunnel',
    icon: Lock,
    accent: 'text-emerald-400 border-emerald-500/25 bg-emerald-500/10',
  },
  {
    key: 'runtime',
    icon: ShieldCheck,
    accent: 'text-violet-400 border-violet-500/25 bg-violet-500/10',
  },
  {
    key: 'data',
    icon: Database,
    accent: 'text-amber-400 border-amber-500/25 bg-amber-500/10',
  },
  {
    key: 'backups',
    icon: HardDrive,
    accent: 'text-rose-400 border-rose-500/25 bg-rose-500/10',
  },
] as const;

export function ArchitectureDiagram() {
  const { t } = useTranslation();

  return (
    <div className="rounded-xl border border-border/80 bg-card/60 p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-emerald-400">
            {t('architecture.topology.eyebrow')}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {t('architecture.topology.subtitle')}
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
        {NODE_META.map((node, index) => {
          const Icon = node.icon;
          return (
            <li
              key={node.key}
              className="relative flex flex-col gap-2 rounded-lg border border-border/70 bg-background/70 p-3.5"
            >
              <div className="flex items-center justify-between">
                <span
                  className={`inline-flex size-8 items-center justify-center rounded-md border ${node.accent}`}
                >
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                {index < NODE_META.length - 1 && (
                  <ArrowRight
                    className="hidden size-4 text-muted-foreground/50 lg:block"
                    aria-hidden="true"
                  />
                )}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-foreground">
                  {t(`architecture.topology.nodes.${node.key}.title`)}
                </p>
                <p className="mt-0.5 font-mono text-xs text-muted-foreground">
                  {t(`architecture.topology.nodes.${node.key}.detail`)}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
