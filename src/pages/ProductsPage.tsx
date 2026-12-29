import { ArrowUpRight, BookOpen, Check, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { LIVE_PRODUCTS, type ProductStatus } from '@/data/nvclab';
import { cn } from '@/lib/utils';

type StatusFilter = 'all' | ProductStatus;

export function ProductsPage() {
  const { t } = useTranslation();
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LIVE_PRODUCTS.filter((product) => {
      if (statusFilter !== 'all' && product.status !== statusFilter) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        product.name,
        product.displayHost,
        product.runtime,
        product.version,
        t(`products.items.${product.id}.tagline`),
        t(`products.items.${product.id}.description`),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, statusFilter, t]);

  const resetFilters = () => {
    setStatusFilter('all');
    setQuery('');
  };

  return (
    <div className="space-y-8">
      <header className="max-w-3xl space-y-2">
        <p className="font-mono text-xs text-emerald-400">{t('products.eyebrow')}</p>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {t('products.title')}
        </h1>
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          {t('products.subtitle')}
        </p>
      </header>

      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-3 border-y border-border py-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label={t('products.filterLabel')}
          className="inline-flex flex-wrap items-center gap-1"
        >
          {(
            [
              { id: 'all', label: t('common.all') },
              { id: 'live', label: t('products.statusLive') },
              { id: 'pre1', label: t('products.statusPre1') },
            ] as const
          ).map((item) => {
            const active = statusFilter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setStatusFilter(item.id)}
                className={cn(
                  'rounded-md border px-3 py-1.5 font-mono text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  active
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-card text-muted-foreground hover:text-foreground',
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:max-w-xs">
          <label htmlFor="product-search" className="sr-only">
            {t('products.searchLabel')}
          </label>
          <Search
            className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            id="product-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('products.searchPlaceholder')}
            className="h-9 w-full rounded-md border border-input bg-card ps-9 pe-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>
      </div>

      {/* Product Specifications */}
      {filtered.length === 0 ? (
        <div
          role="status"
          className="rounded-lg border border-border bg-card p-8 text-center"
        >
          <h2 className="text-base font-semibold text-foreground">{t('products.emptyTitle')}</h2>
          <p className="mt-1.5 text-sm text-muted-foreground">{t('products.emptyDescription')}</p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 inline-flex h-9 items-center rounded-md border border-border bg-secondary px-3.5 text-xs font-medium text-foreground hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {t('common.resetFilters')}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {filtered.map((product, index) => {
            const highlights = t(`products.items.${product.id}.highlights`, {
              returnObjects: true,
            }) as string[];

            return (
              <article
                key={product.id}
                className="flex flex-col justify-between rounded-lg border border-border bg-card p-6"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-muted-foreground tabular-nums">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      {product.avatar && (
                        <span className="flex size-8 items-center justify-center rounded-md border border-border bg-background p-1">
                          <img
                            src={product.avatar}
                            alt=""
                            aria-hidden="true"
                            width={24}
                            height={24}
                            className="size-full object-contain"
                          />
                        </span>
                      )}
                      <div>
                        <h2 translate="no" className="text-lg font-semibold text-foreground">
                          {product.name}
                        </h2>
                        <p className="text-xs text-muted-foreground">
                          {t(`products.items.${product.id}.tagline`)}
                        </p>
                      </div>
                    </div>

                    <span
                      className={cn(
                        'inline-flex shrink-0 items-center gap-1.5 rounded border px-2 py-0.5 font-mono text-xs tabular-nums',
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
                        : t('products.statusPre1')}
                    </span>
                  </div>

                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t(`products.items.${product.id}.description`)}
                  </p>

                  <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-md border border-border bg-border font-mono text-xs">
                    <div className="bg-background px-3 py-2">
                      <dt className="text-muted-foreground">{t('products.specHost')}</dt>
                      <dd translate="no" className="mt-0.5 truncate text-foreground">
                        {product.displayHost}
                      </dd>
                    </div>
                    <div className="bg-background px-3 py-2">
                      <dt className="text-muted-foreground">{t('products.specVersion')}</dt>
                      <dd translate="no" className="mt-0.5 text-foreground tabular-nums">
                        {product.version}
                      </dd>
                    </div>
                    <div className="bg-background px-3 py-2">
                      <dt className="text-muted-foreground">{t('products.specRuntime')}</dt>
                      <dd translate="no" className="mt-0.5 truncate text-foreground">
                        {product.runtime}
                      </dd>
                    </div>
                    <div className="bg-background px-3 py-2">
                      <dt className="text-muted-foreground">{t('products.specModel')}</dt>
                      <dd className="mt-0.5 text-foreground">
                        {product.deployment === 'hosted'
                          ? t('products.deploymentHosted')
                          : t('products.deploymentSelfHosted')}
                      </dd>
                    </div>
                  </dl>

                  <ul className="space-y-1.5 text-sm text-foreground/90">
                    {highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check
                          className="mt-1 size-3.5 shrink-0 text-emerald-400"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                  <div className="flex flex-wrap items-center gap-2">
                    {product.docsUrl && (
                      <a
                        href={product.docsUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border bg-background px-2.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <BookOpen className="size-3.5" aria-hidden="true" />
                        <span>{t('common.docs')}</span>
                      </a>
                    )}
                    {product.repoUrl && (
                      <a
                        href={product.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border bg-background px-2.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <span>{t('common.source')}</span>
                        <ArrowUpRight className="size-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  <a
                    href={product.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-9 items-center gap-1.5 rounded-md bg-primary px-3.5 text-xs font-semibold text-primary-foreground transition-colors hover:bg-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span>{t('products.launch', { name: product.name })}</span>
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
