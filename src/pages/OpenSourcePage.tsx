import { ArrowUpRight, Check, Copy, FolderGit2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { EXTERNAL_LINKS, OPEN_SOURCE_REPOS } from '@/data/nvclab';
import { cn } from '@/lib/utils';

export function OpenSourcePage() {
  const { t } = useTranslation();
  const [selectedTag, setSelectedTag] = useState<string>('all');
  const [copyState, setCopyState] = useState<{ key: string; status: 'copied' | 'error' } | null>(
    null,
  );

  const allTags = useMemo(() => {
    const set = new Set<string>();
    for (const repo of OPEN_SOURCE_REPOS) {
      for (const tag of repo.tags) set.add(tag);
    }
    return [...set];
  }, []);

  const filtered = useMemo(() => {
    if (selectedTag === 'all') return OPEN_SOURCE_REPOS;
    return OPEN_SOURCE_REPOS.filter((r) => r.tags.includes(selectedTag));
  }, [selectedTag]);

  const handleCopyClone = async (key: string, command: string) => {
    try {
      await navigator.clipboard.writeText(command);
      setCopyState({ key, status: 'copied' });
    } catch {
      setCopyState({ key, status: 'error' });
    }
  };

  return (
    <div className="space-y-8">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-3xl space-y-2">
          <p className="font-mono text-xs text-emerald-400">{t('openSource.eyebrow')}</p>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {t('openSource.title')}
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            {t('openSource.subtitle')}
          </p>
        </div>

        <a
          href={EXTERNAL_LINKS.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-9 shrink-0 items-center gap-1.5 self-start rounded-md border border-border bg-card px-3.5 font-mono text-xs font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:self-auto"
        >
          <span>{t('openSource.viewAll')}</span>
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </a>
      </header>

      {/* Tag Filter */}
      <div
        role="group"
        aria-label={t('openSource.filterLabel')}
        className="flex flex-wrap items-center gap-1.5 border-y border-border py-4"
      >
        <button
          type="button"
          aria-pressed={selectedTag === 'all'}
          onClick={() => setSelectedTag('all')}
          className={cn(
            'rounded-md border px-2.5 py-1 font-mono text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
            selectedTag === 'all'
              ? 'border-primary bg-primary text-primary-foreground'
              : 'border-border bg-card text-muted-foreground hover:text-foreground',
          )}
        >
          {t('common.all')}
        </button>
        {allTags.map((tag) => {
          const active = selectedTag === tag;
          return (
            <button
              key={tag}
              type="button"
              translate="no"
              aria-pressed={active}
              onClick={() => setSelectedTag(tag)}
              className={cn(
                'rounded-md border px-2.5 py-1 font-mono text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                active
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-card text-muted-foreground hover:text-foreground',
              )}
            >
              {tag}
            </button>
          );
        })}
      </div>

      {/* Live region for clipboard announcements */}
      <div role="status" aria-live="polite" className="sr-only">
        {copyState?.status === 'copied'
          ? t('common.copied')
          : copyState?.status === 'error'
            ? t('common.copyFailed')
            : ''}
      </div>

      {filtered.length === 0 ? (
        <div role="status" className="rounded-lg border border-border bg-card p-8 text-center">
          <h2 className="text-base font-semibold text-foreground">{t('openSource.emptyTitle')}</h2>
          <p className="mt-1.5 text-sm text-muted-foreground">
            {t('openSource.emptyDescription')}
          </p>
          <button
            type="button"
            onClick={() => setSelectedTag('all')}
            className="mt-4 inline-flex h-9 items-center rounded-md border border-border bg-secondary px-3.5 text-xs font-medium text-foreground hover:bg-accent"
          >
            {t('common.resetFilters')}
          </button>
        </div>
      ) : (
        <div className="divide-y divide-border overflow-hidden rounded-lg border border-border bg-card">
          {filtered.map((repo) => {
            const isCopied = copyState?.key === repo.key && copyState.status === 'copied';
            const isFailed = copyState?.key === repo.key && copyState.status === 'error';

            return (
              <article
                key={repo.key}
                className="flex flex-col gap-4 p-5 lg:flex-row lg:items-center lg:justify-between"
              >
                <div className="min-w-0 space-y-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noreferrer"
                      translate="no"
                      className="inline-flex items-center gap-2 font-mono text-sm font-semibold text-foreground hover:text-emerald-300"
                    >
                      <FolderGit2 className="size-4 text-emerald-400" aria-hidden="true" />
                      <span>{repo.fullName}</span>
                      <ArrowUpRight className="size-3.5 text-muted-foreground" aria-hidden="true" />
                    </a>
                    <span className="rounded border border-border bg-background px-2 py-0.5 font-mono text-xs text-muted-foreground">
                      {t('openSource.licenseLabel')}: <span translate="no" className="text-foreground">{repo.license}</span>
                    </span>
                  </div>

                  <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
                    {t(`openSource.items.${repo.key}`)}
                  </p>

                  <div translate="no" className="flex flex-wrap gap-1.5 font-mono text-xs text-muted-foreground">
                    {repo.tags.map((tag) => (
                      <span key={tag} className="rounded border border-border px-1.5 py-0.5">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2 rounded-md border border-border bg-background px-3 py-2 font-mono text-xs">
                  <code translate="no" className="max-w-[260px] truncate text-muted-foreground sm:max-w-xs">
                    {repo.cloneUrl}
                  </code>
                  <button
                    type="button"
                    onClick={() => handleCopyClone(repo.key, repo.cloneUrl)}
                    aria-label={t('openSource.cloneLabel', { name: repo.name })}
                    className="inline-flex items-center gap-1 rounded border border-border bg-card px-2 py-1 text-xs text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {isCopied ? (
                      <>
                        <Check className="size-3 text-emerald-400" aria-hidden="true" />
                        <span className="text-emerald-300">{t('common.copied')}</span>
                      </>
                    ) : isFailed ? (
                      <span className="text-destructive">{t('common.copyFailed')}</span>
                    ) : (
                      <>
                        <Copy className="size-3" aria-hidden="true" />
                        <span>{t('common.copy')}</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
