import { Activity, ArrowRight, ArrowUpRight, FolderGit2, Terminal } from 'lucide-react';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Navbar } from '@/components/Navbar';
import { ProductsBentoGrid } from '@/components/ProductsBentoGrid';
import DotField from '@/components/kokonutui/dot-field';
import { LIVE_PRODUCTS, OPEN_SOURCE_REPOS } from '@/data/nvclab';
import { normalizeLanguage } from '@/i18n';

const PRINCIPLE_KEYS = ['noAds', 'selfHost', 'openSource', 'uptime'] as const;

export function App() {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    const lang = normalizeLanguage(i18n.resolvedLanguage);
    document.documentElement.lang = lang;
    document.title = t('meta.title');
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', t('meta.description'));
  }, [i18n.resolvedLanguage, t]);

  return (
    <div className="relative min-h-dvh bg-background text-foreground">
      <DotField
        className="pointer-events-none fixed inset-0 z-0 bg-transparent opacity-30"
        interactive={false}
      >
        {null}
      </DotField>

      <Navbar />

      <main id="main-content" className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <section className="pb-16 pt-12 sm:pb-24 sm:pt-16">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-12">
            <div>
              <a
                href="https://status.nvclab.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/[0.08] px-3 py-1 font-mono text-xs text-emerald-300 transition-colors hover:border-emerald-400/50 hover:bg-emerald-500/[0.12]"
              >
                <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                <span>{t('hero.statusPill')}</span>
                <ArrowUpRight className="size-3 text-emerald-300/80" aria-hidden="true" />
              </a>

              <h1 className="mt-5 max-w-2xl text-4xl font-semibold tracking-tight text-foreground sm:text-5xl sm:leading-[1.08]">
                {t('hero.title')}
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-[17px]">
                <span translate="no" className="font-semibold text-foreground">
                  NvcLab
                </span>{' '}
                {t('hero.subtitle')}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#products"
                  className="inline-flex h-10 items-center gap-2 rounded-xl bg-emerald-400 px-4 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span>{t('hero.ctaProducts')}</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
                <a
                  href="https://github.com/NvcLab"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.03] px-4 text-sm font-medium text-foreground transition-colors hover:border-white/[0.22] hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Terminal className="size-4 text-emerald-400" aria-hidden="true" />
                  <span>{t('hero.ctaOpenSource')}</span>
                  <ArrowUpRight className="size-3.5 text-muted-foreground" aria-hidden="true" />
                </a>
              </div>

              {/* Quick service jump bar */}
              <div
                translate="no"
                className="mt-7 flex flex-wrap items-center gap-2 font-mono text-xs"
              >
                {LIVE_PRODUCTS.map((p) => (
                  <a
                    key={p.id}
                    href={p.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/[0.09] bg-[#0c0d12]/90 px-3 py-1.5 text-zinc-300 transition-colors hover:border-emerald-400/40 hover:text-foreground"
                  >
                    <span
                      className={
                        p.status === 'live'
                          ? 'size-1.5 rounded-full bg-emerald-400'
                          : 'size-1.5 rounded-full bg-amber-400'
                      }
                      aria-hidden="true"
                    />
                    <span>{p.displayHost}</span>
                    <ArrowUpRight className="size-3 text-zinc-500" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            {/* Services spec panel */}
            <div className="overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0c0d12]/95 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
              <div className="flex items-center justify-between border-b border-white/[0.07] bg-white/[0.02] px-4 py-3">
                <span translate="no" className="font-mono text-xs text-muted-foreground">
                  {t('hero.panel.header')}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                  <Activity className="size-3" aria-hidden="true" />
                  {t('hero.panel.status')}
                </span>
              </div>

              <dl className="divide-y divide-white/[0.06] font-mono text-xs">
                {[
                  { label: 'HubSupports', value: t('hero.panel.hubsupportsValue'), noTranslate: true },
                  { label: 'GameHub', value: t('hero.panel.gamehubValue'), noTranslate: true },
                  { label: 'idwick', value: t('hero.panel.idwickValue'), noTranslate: true, accent: true },
                  { label: t('hero.panel.adsLabel'), value: t('hero.panel.adsValue') },
                  { label: t('hero.panel.monitoringLabel'), value: t('hero.panel.monitoringValue') },
                ].map((row) => (
                  <div key={row.label} className="flex items-center justify-between gap-4 px-4 py-3">
                    <dt translate={row.noTranslate ? 'no' : undefined} className="text-muted-foreground">
                      {row.label}
                    </dt>
                    <dd
                      className={
                        row.accent
                          ? 'text-right font-medium text-amber-300 tabular-nums'
                          : 'text-right font-medium text-foreground tabular-nums'
                      }
                    >
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Products Bento Grid */}
        <section id="products" className="scroll-mt-24 border-t border-white/[0.07] py-16 sm:py-20">
          <div className="mb-8 max-w-2xl">
            <p className="font-mono text-xs text-emerald-400/90">{t('products.eyebrow')}</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {t('products.title')}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {t('products.subtitle')}
            </p>
          </div>

          <ProductsBentoGrid />
        </section>

        {/* Principles Strip */}
        <section className="border-t border-white/[0.07] py-12 sm:py-16">
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
            {PRINCIPLE_KEYS.map((key) => (
              <div key={key} className="bg-[#0c0d12] p-5">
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

        {/* Open Source Repositories */}
        <section id="open-source" className="scroll-mt-24 border-t border-white/[0.07] py-16 sm:py-20">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs text-emerald-400/90">{t('openSource.eyebrow')}</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {t('openSource.title')}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {t('openSource.subtitle')}
              </p>
            </div>
            <a
              href="https://github.com/NvcLab"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 self-start font-mono text-xs text-muted-foreground transition-colors hover:text-foreground sm:self-auto"
            >
              <span>{t('openSource.viewAll')}</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] md:grid-cols-2">
            {OPEN_SOURCE_REPOS.map((repo) => (
              <a
                key={repo.key}
                href={repo.url}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col justify-between bg-[#0c0d12] p-5 transition-colors hover:bg-[#111219] sm:p-6"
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
                      className="size-4 text-zinc-500 transition-colors group-hover:text-emerald-400"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {t(`openSource.items.${repo.key}`)}
                  </p>
                </div>

                <div translate="no" className="mt-4 flex flex-wrap gap-1.5 font-mono text-[10px] text-zinc-400">
                  {repo.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-white/[0.07] bg-white/[0.025] px-1.5 py-0.5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/[0.07]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 text-xs text-muted-foreground sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <img
              src="/brand/nvclab.svg"
              alt=""
              aria-hidden="true"
              width={20}
              height={20}
              className="size-5 rounded object-cover"
            />
            <span>{t('footer.tagline')}</span>
          </div>
          <div className="flex flex-wrap items-center gap-4 font-mono">
            <a href="https://github.com/NvcLab" target="_blank" rel="noreferrer" className="hover:text-foreground">
              GitHub
            </a>
            <a
              href="https://github.com/NvcLab/nvclab-issues"
              target="_blank"
              rel="noreferrer"
              className="hover:text-foreground"
            >
              Issues
            </a>
            <a
              href="https://status.nvclab.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-foreground"
            >
              {t('footer.status')}
            </a>
            <a
              href="https://t.me/HubSupportsBot"
              target="_blank"
              rel="noreferrer"
              className="hover:text-foreground"
            >
              {t('footer.supportBot')}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
