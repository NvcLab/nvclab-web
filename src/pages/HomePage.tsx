import { Activity, ArrowRight, ArrowUpRight, BookOpen, FolderGit2, Terminal } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { EXTERNAL_LINKS, LIVE_PRODUCTS, OPEN_SOURCE_REPOS } from '@/data/nvclab';
import { cn } from '@/lib/utils';

const PRINCIPLE_KEYS = ['noAds', 'selfHost', 'openSource', 'uptime'] as const;

export function HomePage() {
  const { t } = useTranslation();

  return (
    <div className="space-y-16">
      {/* Header & Service Registry */}
      <section className="space-y-8">
        <div className="max-w-3xl space-y-5">
          <a
            href={EXTERNAL_LINKS.status}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-1 font-mono text-xs text-emerald-300 transition-colors hover:border-emerald-400/60"
          >
            <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
            <span>{t('home.statusPill')}</span>
            <ArrowUpRight className="size-3" aria-hidden="true" />
          </a>

          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-5xl sm:leading-[1.08]">
            {t('home.title')}
          </h1>

          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            <span translate="no" className="font-semibold text-foreground">
              NvcLab
            </span>{' '}
            {t('home.subtitle')}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/products"
              className="inline-flex h-10 items-center gap-2 rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span>{t('home.ctaProducts')}</span>
              <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
            <a
              href={EXTERNAL_LINKS.docs}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-md border border-border bg-card px-4 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <BookOpen className="size-4 text-emerald-400" aria-hidden="true" />
              <span>{t('home.ctaDocs')}</span>
              <ArrowUpRight className="size-3.5 text-muted-foreground" aria-hidden="true" />
            </a>
            <a
              href={EXTERNAL_LINKS.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-md border border-border bg-card px-4 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Terminal className="size-4 text-emerald-400" aria-hidden="true" />
              <span translate="no">{t('home.ctaGithub')}</span>
              <ArrowUpRight className="size-3.5 text-muted-foreground" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Service Registry Table */}
        <div className="overflow-hidden rounded-lg border border-border bg-card">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-secondary/40 px-4 py-2.5">
            <span translate="no" className="font-mono text-xs text-muted-foreground">
              {t('home.registry.header')}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-300">
              <Activity className="size-3.5" aria-hidden="true" />
              {t('home.registry.status')}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-start text-sm">
              <thead>
                <tr className="border-b border-border text-xs text-muted-foreground">
                  <th scope="col" className="px-4 py-2.5 text-start font-medium">
                    {t('home.registry.colService')}
                  </th>
                  <th scope="col" className="px-4 py-2.5 text-start font-medium">
                    {t('home.registry.colHost')}
                  </th>
                  <th scope="col" className="hidden px-4 py-2.5 text-start font-medium sm:table-cell">
                    {t('home.registry.colRuntime')}
                  </th>
                  <th scope="col" className="px-4 py-2.5 text-end font-medium">
                    {t('home.registry.colStatus')}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {LIVE_PRODUCTS.map((product) => (
                  <tr key={product.id} className="transition-colors hover:bg-secondary/30">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        {product.avatar && (
                          <img
                            src={product.avatar}
                            alt=""
                            aria-hidden="true"
                            width={20}
                            height={20}
                            className="size-5 shrink-0 rounded object-contain"
                          />
                        )}
                        <span translate="no" className="font-medium text-foreground">
                          {product.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 font-mono text-xs">
                      <a
                        href={product.url}
                        target="_blank"
                        rel="noreferrer"
                        translate="no"
                        className="inline-flex items-center gap-1 text-foreground underline-offset-4 hover:text-emerald-300 hover:underline"
                      >
                        <span>{product.displayHost}</span>
                        <ArrowUpRight className="size-3 text-muted-foreground" aria-hidden="true" />
                      </a>
                    </td>
                    <td
                      translate="no"
                      className="hidden px-4 py-3 font-mono text-xs text-muted-foreground tabular-nums sm:table-cell"
                    >
                      {product.runtime}
                    </td>
                    <td className="px-4 py-3 text-end">
                      <span
                        className={cn(
                          'inline-flex items-center gap-1.5 rounded border px-2 py-0.5 font-mono text-xs tabular-nums',
                          product.status === 'live'
                            ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300'
                            : 'border-amber-500/35 bg-amber-500/10 text-amber-300',
                        )}
                      >
                        <span
                          className={cn(
                            'size-1.5 rounded-full',
                            product.status === 'live' ? 'bg-emerald-400' : 'bg-amber-400',
                          )}
                          aria-hidden="true"
                        />
                        {product.status === 'live'
                          ? t('products.statusLive')
                          : product.version}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="border-t border-border bg-secondary/20 px-4 py-2.5 text-end">
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-300 hover:underline"
            >
              <span>{t('home.registry.viewAll')}</span>
              <ArrowRight className="size-3.5 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Operating Principles */}
      <section className="space-y-5 border-t border-border pt-12">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            {t('home.principlesTitle')}
          </h2>
          <Link
            to="/principles"
            className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground hover:text-foreground"
          >
            <span>{t('home.principlesLink')}</span>
            <ArrowRight className="size-3.5 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {PRINCIPLE_KEYS.map((key) => (
            <div key={key} className="bg-card p-5">
              <h3 className="text-sm font-semibold text-foreground">
                {t(`principles.${key}.title`)}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {t(`principles.${key}.description`)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Open Source Preview */}
      <section className="space-y-5 border-t border-border pt-12">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            {t('home.reposTitle')}
          </h2>
          <Link
            to="/open-source"
            className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground hover:text-foreground"
          >
            <span>{t('home.reposLink')}</span>
            <ArrowRight className="size-3.5 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-2">
          {OPEN_SOURCE_REPOS.slice(0, 4).map((repo) => (
            <a
              key={repo.key}
              href={repo.url}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col justify-between bg-card p-5 transition-colors hover:bg-secondary/40"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span
                    translate="no"
                    className="inline-flex items-center gap-2 font-mono text-sm font-semibold text-foreground"
                  >
                    <FolderGit2 className="size-4 text-emerald-400" aria-hidden="true" />
                    {repo.fullName}
                  </span>
                  <ArrowUpRight
                    className="size-4 text-muted-foreground transition-colors group-hover:text-emerald-300"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {t(`openSource.items.${repo.key}`)}
                </p>
              </div>
              <div
                translate="no"
                className="mt-4 flex flex-wrap items-center gap-1.5 font-mono text-xs text-muted-foreground"
              >
                <span className="rounded border border-border bg-background px-1.5 py-0.5 text-foreground">
                  {repo.license}
                </span>
                {repo.tags.map((tag) => (
                  <span key={tag} className="rounded border border-border px-1.5 py-0.5">
                    {tag}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
