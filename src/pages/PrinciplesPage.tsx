import { Activity, ArrowUpRight, Shield } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { EXTERNAL_LINKS } from '@/data/nvclab';

const PRINCIPLE_KEYS = ['noAds', 'selfHost', 'openSource', 'uptime'] as const;

export function PrinciplesPage() {
  const { t } = useTranslation();

  return (
    <div className="space-y-12">
      <header className="max-w-3xl space-y-2">
        <p className="font-mono text-xs text-emerald-400">{t('principles.eyebrow')}</p>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {t('principles.title')}
        </h1>
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          {t('principles.subtitle')}
        </p>
      </header>

      <section className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-2">
        {PRINCIPLE_KEYS.map((key, idx) => (
          <article key={key} className="bg-card p-6">
            <span className="font-mono text-xs text-emerald-400 tabular-nums">
              {String(idx + 1).padStart(2, '0')}
            </span>
            <h2 className="mt-2 text-base font-semibold text-foreground">
              {t(`principles.${key}.title`)}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {t(`principles.${key}.description`)}
            </p>
          </article>
        ))}
      </section>

      <section className="rounded-lg border border-border bg-card p-6">
        <div className="flex items-center gap-2">
          <Shield className="size-4 text-emerald-400" aria-hidden="true" />
          <h2 className="text-base font-semibold text-foreground">
            {t('principles.securityTitle')}
          </h2>
        </div>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          {t('principles.securityBody')}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <a
            href={EXTERNAL_LINKS.security}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-9 items-center gap-1.5 rounded-md bg-primary px-3.5 text-xs font-semibold text-primary-foreground transition-colors hover:bg-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span>{t('principles.securityPolicy')}</span>
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
          <a
            href={EXTERNAL_LINKS.issues}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border bg-background px-3.5 text-xs font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span>{t('principles.issueTracker')}</span>
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
          <a
            href={EXTERNAL_LINKS.status}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border bg-background px-3.5 text-xs font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Activity className="size-3.5 text-emerald-400" aria-hidden="true" />
            <span>{t('principles.statusPage')}</span>
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
}
