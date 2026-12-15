import {
  Activity,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  GitBranch,
  Mail,
  MessageSquare,
} from 'lucide-react';
import { MotionConfig, motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import DotField from '@/components/kokonutui/dot-field';
import GradientButton from '@/components/kokonutui/gradient-button';
import { Navbar } from '@/components/Navbar';
import { Badge } from '@/components/ui/badge';
import {
  HERO_METRICS,
  LIVE_PRODUCTS,
  OPEN_SOURCE_REPOS,
} from '@/data/nvclab';
import type { ProductMeta } from '@/data/nvclab';
import { cn } from '@/lib/utils';

const SURFACE_CARD =
  'bg-linear-to-b from-card/90 to-background/95 shadow-[inset_0_1px_0_rgba(255,255,255,0.075),0_14px_36px_-18px_rgba(0,0,0,0.75)]';

const FADE_UP = {
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
};

const ACCENT_STYLES: Record<
  ProductMeta['accent'],
  {
    borderHover: string;
    topLine: string;
    check: string;
    glow: string;
    badge: string;
    dot: string;
    buttonHover: string;
  }
> = {
  emerald: {
    borderHover: 'hover:border-emerald-500/40',
    topLine: 'from-transparent via-emerald-400/50 to-transparent',
    check: 'text-emerald-400',
    glow: 'from-emerald-500/[0.11] via-emerald-500/[0.02] to-transparent',
    badge: 'text-emerald-300',
    dot: 'bg-emerald-400',
    buttonHover: 'hover:border-emerald-400/40 hover:bg-emerald-500/15 hover:text-emerald-200',
  },
  indigo: {
    borderHover: 'hover:border-indigo-500/40',
    topLine: 'from-transparent via-indigo-400/50 to-transparent',
    check: 'text-indigo-400',
    glow: 'from-indigo-500/[0.12] via-indigo-500/[0.02] to-transparent',
    badge: 'text-indigo-300',
    dot: 'bg-indigo-400',
    buttonHover: 'hover:border-indigo-400/40 hover:bg-indigo-500/15 hover:text-indigo-200',
  },
  amber: {
    borderHover: 'hover:border-amber-500/40',
    topLine: 'from-transparent via-amber-400/55 to-transparent',
    check: 'text-amber-400',
    glow: 'from-amber-500/[0.12] via-orange-500/[0.03] to-transparent',
    badge: 'text-amber-300',
    dot: 'bg-amber-400',
    buttonHover: 'hover:border-amber-400/40 hover:bg-amber-500/15 hover:text-amber-200',
  },
};

export function App() {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  const handleScrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip text-foreground">
        {/* Full-page layered atmospheric background (pure Tailwind CSS 4) */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
          <div className="absolute inset-0 bg-[radial-gradient(62%_50%_at_16%_0%,rgba(16,185,129,0.22),transparent_68%),radial-gradient(54%_46%_at_88%_20%,rgba(99,102,241,0.18),transparent_70%),radial-gradient(58%_46%_at_50%_85%,rgba(20,184,166,0.14),transparent_74%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-size-[64px_64px] mask-[radial-gradient(ellipse_90%_75%_at_50%_30%,#000_30%,transparent_100%)]" />
        </div>

        <div className="relative z-10">
          <Navbar />

          <main id="main-content">
            {/* Hero */}
            <section className="relative overflow-hidden border-b border-border/70">
              <DotField
                className="min-h-0 block bg-transparent text-emerald-300/85 dark:bg-transparent dark:text-emerald-300/85"
                spacing={22}
                seed={42}
                interactive
              >
                <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-16 pt-14 text-foreground sm:px-6 sm:pb-24 sm:pt-20 lg:px-8">
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="max-w-3xl"
                >
                  <a
                    href="https://status.nvclab.com"
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/[0.08] px-3 py-1 text-xs font-medium text-emerald-300 backdrop-blur-md transition-colors hover:border-emerald-400/45 hover:bg-emerald-500/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span className="relative flex size-2" aria-hidden="true">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
                    </span>
                    {t('hero.statusPill')}
                    <ArrowUpRight
                      className="size-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>

                  <h1 className="mt-6 bg-linear-to-b from-white via-zinc-100 to-zinc-400 bg-clip-text text-balance text-4xl font-semibold tracking-tight text-transparent sm:text-5xl lg:text-6xl">
                    {t('hero.title')}
                  </h1>

                  <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
                    <span translate="no" className="font-medium text-foreground">
                      NvcLab
                    </span>{' '}
                    {t('hero.subtitle')}
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <GradientButton
                      type="button"
                      variant="emerald"
                      onClick={() => handleScrollTo('products')}
                      className="h-11 rounded-xl px-5 text-sm font-medium"
                    >
                      <span className="inline-flex items-center gap-2 text-emerald-200">
                        {t('hero.ctaProducts')}
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                      </span>
                    </GradientButton>

                    <a
                      href="#open-source"
                      className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.03] px-5 text-sm font-medium text-foreground backdrop-blur-md transition-colors hover:border-white/20 hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <GitBranch className="size-4 text-muted-foreground" aria-hidden="true" />
                      {t('hero.ctaOpenSource')}
                    </a>
                  </div>
                </motion.div>

                {/* Segmented Metric Bar */}
                <motion.dl
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className={cn(
                    SURFACE_CARD,
                    'mt-14 grid grid-cols-2 divide-y divide-white/[0.06] overflow-hidden rounded-2xl border border-white/[0.08] sm:grid-cols-4 sm:divide-x sm:divide-y-0',
                  )}
                >
                  {HERO_METRICS.map((metric) => (
                    <div
                      key={metric.key}
                      className="group relative px-5 py-4 transition-colors hover:bg-white/[0.025]"
                    >
                      <dt className="text-xs font-medium text-muted-foreground">
                        {t(`hero.metrics.${metric.key}`)}
                      </dt>
                      <dd className="mt-1.5 font-mono text-2xl font-semibold tracking-tight tabular-nums text-foreground sm:text-3xl">
                        {metric.value}
                      </dd>
                    </div>
                  ))}
                </motion.dl>
                </div>
              </DotField>
            </section>

            {/* Live Products — Asymmetric Bento Showcase */}
            <section
              id="products"
              className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
            >
              <motion.div
                {...FADE_UP}
                className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
              >
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-emerald-400">
                    {t('products.eyebrow')}
                  </p>
                  <h2 className="mt-2 text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
                    {t('products.title')}
                  </h2>
                </div>
                <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                  {t('products.subtitle')}
                </p>
              </motion.div>

              <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
                {LIVE_PRODUCTS.map((product, index) => {
                  const highlights = t(`products.items.${product.id}.highlights`, {
                    returnObjects: true,
                  }) as string[];
                  const tags = t(`products.items.${product.id}.tags`, {
                    returnObjects: true,
                  }) as string[];

                  const style = ACCENT_STYLES[product.accent];
                  const isWip = product.status === 'wip';
                  const isAmber = product.accent === 'amber';
                  const isFullSpan = product.id === 'idwick';
                  const colSpanClass =
                    product.id === 'hubsupports'
                      ? 'lg:col-span-7'
                      : product.id === 'gamehub'
                        ? 'lg:col-span-5'
                        : 'lg:col-span-12';

                  return (
                    <motion.article
                      key={product.id}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.12 }}
                      transition={{
                        duration: 0.42,
                        delay: index * 0.06,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={cn(
                        SURFACE_CARD,
                        'group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] transition-[border-color,box-shadow,background-color] duration-300',
                        style.borderHover,
                        colSpanClass,
                      )}
                    >
                      {/* Top hairline accent & soft corner glow */}
                      <div
                        aria-hidden="true"
                        className={cn(
                          'pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r opacity-60 transition-opacity duration-300 group-hover:opacity-100',
                          style.topLine,
                        )}
                      />
                      <div
                        aria-hidden="true"
                        className={cn(
                          'pointer-events-none absolute inset-x-0 top-0 h-36 bg-linear-to-b opacity-65 transition-opacity duration-300 group-hover:opacity-100',
                          style.glow,
                        )}
                      />

                      <div
                        className={cn(
                          'relative flex flex-1 flex-col p-6',
                          isFullSpan && 'lg:grid lg:grid-cols-12 lg:gap-8',
                        )}
                      >
                        <div className={cn('flex flex-col', isFullSpan && 'lg:col-span-6')}>
                          <div className="flex items-center justify-between gap-2">
                            <Badge
                              variant="secondary"
                              className="border border-white/[0.08] bg-white/[0.04] font-mono text-[11px] font-normal text-muted-foreground"
                            >
                              {t(`products.items.${product.id}.category`)}
                            </Badge>
                            <span
                              className={cn(
                                'inline-flex items-center gap-1.5 rounded-full border border-white/[0.07] bg-background/60 px-2.5 py-0.5 font-mono text-[11px]',
                                style.badge,
                              )}
                            >
                              <span
                                className={cn('size-1.5 rounded-full', style.dot)}
                                aria-hidden="true"
                              />
                              {isWip ? t('products.statusWip') : t('products.statusLive')}
                            </span>
                          </div>

                          <div className="mt-5 flex items-center gap-3.5">
                            <div
                              className={cn(
                                'size-12 shrink-0 overflow-hidden rounded-xl border border-white/15 shadow-md transition-transform duration-300 group-hover:scale-[1.03]',
                                isAmber ? 'bg-[#0F172A] p-1.5' : 'bg-[#101012]',
                              )}
                            >
                              <img
                                src={product.avatar}
                                alt={`${product.name} logo`}
                                width={48}
                                height={48}
                                className={cn(
                                  'size-full',
                                  isAmber ? 'object-contain' : 'object-cover',
                                )}
                              />
                            </div>
                            <div className="min-w-0">
                              <h3
                                className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
                                translate="no"
                              >
                                {product.name}
                              </h3>
                              <p className="mt-0.5 text-sm font-medium text-foreground/80">
                                {t(`products.items.${product.id}.tagline`)}
                              </p>
                            </div>
                          </div>

                          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                            {t(`products.items.${product.id}.description`)}
                          </p>
                        </div>

                        <div
                          className={cn(
                            'mt-5 flex flex-1 flex-col justify-between gap-5',
                            isFullSpan && 'lg:col-span-6 lg:mt-0 lg:justify-center',
                          )}
                        >
                          <ul
                            className={cn(
                              'space-y-2.5',
                              isFullSpan && 'grid grid-cols-1 gap-2.5 space-y-0 sm:grid-cols-2',
                            )}
                          >
                            {highlights.map((highlight) => (
                              <li
                                key={highlight}
                                className={cn(
                                  'flex items-start gap-2.5 text-sm text-foreground/90',
                                  isFullSpan &&
                                    'rounded-xl border border-white/[0.06] bg-white/[0.02] p-3',
                                )}
                              >
                                <CheckCircle2
                                  className={cn('mt-0.5 size-4 shrink-0', style.check)}
                                  aria-hidden="true"
                                />
                                <span>{highlight}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="flex flex-wrap gap-1.5">
                            {tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-md border border-white/[0.07] bg-background/60 px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="relative flex items-center justify-between border-t border-white/[0.06] bg-white/[0.015] px-6 py-3.5">
                        <span
                          className="font-mono text-xs text-muted-foreground"
                          translate="no"
                        >
                          {product.displayHost}
                        </span>
                        <a
                          href={product.url}
                          target="_blank"
                          rel="noreferrer"
                          className={cn(
                            'inline-flex items-center gap-1.5 rounded-lg border border-white/[0.09] bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                            style.buttonHover,
                          )}
                        >
                          {t('products.launch', { name: product.name })}
                          <ExternalLink className="size-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            </section>

            {/* Open Source */}
            <section
              id="open-source"
              className="scroll-mt-24 border-t border-border/60 bg-white/[0.01]"
            >
              <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
                <motion.div
                  {...FADE_UP}
                  className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
                >
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.16em] text-emerald-400">
                      {t('openSource.eyebrow')}
                    </p>
                    <h2 className="mt-2 text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
                      {t('openSource.title')}
                    </h2>
                  </div>
                  <a
                    href="https://github.com/NVCLab"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-fit items-center gap-1.5 rounded-xl border border-white/[0.09] bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:border-emerald-400/40 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {t('openSource.viewAll')}
                    <ArrowUpRight className="size-3.5 text-emerald-400" aria-hidden="true" />
                  </a>
                </motion.div>

                <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {OPEN_SOURCE_REPOS.map((repo, index) => (
                    <motion.a
                      key={repo.fullName}
                      href={repo.url}
                      target="_blank"
                      rel="noreferrer"
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.12 }}
                      transition={{
                        duration: 0.4,
                        delay: index * 0.05,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={cn(
                        SURFACE_CARD,
                        'group flex flex-col justify-between rounded-2xl border border-white/[0.08] p-5 transition-[border-color,box-shadow,background-color] duration-250 hover:border-emerald-500/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                      )}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <GitBranch className="size-4 text-emerald-400" aria-hidden="true" />
                            <span className="font-mono text-xs" translate="no">
                              {repo.fullName}
                            </span>
                          </div>
                          <ArrowUpRight
                            className="size-4 text-muted-foreground transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-emerald-300"
                            aria-hidden="true"
                          />
                        </div>

                        <h3
                          className="mt-3 text-lg font-semibold tracking-tight text-foreground group-hover:text-emerald-200"
                          translate="no"
                        >
                          {repo.name}
                        </h3>

                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                          {t(`openSource.items.${repo.key}`)}
                        </p>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
                        <div className="flex flex-wrap gap-1.5">
                          {repo.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md border border-white/[0.07] bg-background/60 px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                              translate="no"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <span className="font-mono text-xs text-emerald-400">
                          {t('openSource.inspect')}
                        </span>
                      </div>
                    </motion.a>
                  ))}
                </div>
              </div>
            </section>
          </main>

        {/* Footer */}
        <footer className="border-t border-white/[0.07] bg-background/80">
          <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
            <div className="flex items-center gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-white/15 bg-[#101012]">
                <img
                  src="/brand/nvclab.svg"
                  alt="NvcLab"
                  width={36}
                  height={36}
                  className="size-full object-cover"
                />
              </span>
              <div className="space-y-0.5">
                <span className="font-semibold tracking-tight" translate="no">
                  NvcLab
                </span>
                <p className="text-xs text-muted-foreground">{t('footer.tagline')}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <a
                href="https://status.nvclab.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Activity className="size-3.5 text-emerald-400" aria-hidden="true" />
                {t('footer.status')}
              </a>
              <a
                href="https://t.me/NVCLabSupportBot"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <MessageSquare className="size-3.5" aria-hidden="true" />
                {t('footer.supportBot')}
              </a>
              <a
                href="mailto:support@nvclab.com"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                translate="no"
              >
                <Mail className="size-3.5" aria-hidden="true" />
                support@nvclab.com
              </a>
              <a
                href="https://github.com/NVCLab"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                translate="no"
              >
                GitHub
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
              <span className="font-mono text-xs text-muted-foreground/75" translate="no">
                © {currentYear} NvcLab
              </span>
            </div>
          </div>
          </footer>
        </div>
      </div>
    </MotionConfig>
  );
}

export default App;
