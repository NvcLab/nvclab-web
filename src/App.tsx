import {
  Activity,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  GitBranch,
  Mail,
  MessageSquare,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Navbar } from '@/components/Navbar';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import {
  HERO_METRICS,
  LIVE_PRODUCTS,
  OPEN_SOURCE_REPOS,
} from '@/data/nvclab';
import { cn } from '@/lib/utils';

export function App() {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <div className="relative min-h-screen overflow-x-clip bg-background text-foreground">
      {/* Layered atmospheric background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div className="ambient-orb-a absolute -left-32 -top-40 h-[36rem] w-[36rem] rounded-full bg-emerald-500/[0.11] blur-[120px]" />
        <div className="ambient-orb-b absolute -right-24 top-20 h-[32rem] w-[32rem] rounded-full bg-indigo-500/[0.11] blur-[130px]" />
        <div className="absolute bottom-[-12rem] left-1/3 h-[28rem] w-[42rem] rounded-full bg-teal-500/[0.07] blur-[140px]" />
        <div className="bg-site-grid absolute inset-0" />
        <div className="bg-site-noise absolute inset-0 opacity-[0.035]" />
      </div>

      <Navbar />

      <main id="main-content">
        {/* Hero */}
        <section className="relative border-b border-border/60">
          <div className="mx-auto max-w-6xl px-4 pb-16 pt-16 sm:px-6 sm:pb-24 sm:pt-24 lg:px-8">
            <div className="max-w-3xl">
              <a
                href="https://status.nvclab.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300 transition-colors hover:bg-emerald-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="relative flex size-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
                </span>
                {t('hero.statusPill')}
                <ArrowUpRight className="size-3" aria-hidden="true" />
              </a>

              <h1 className="mt-6 text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                {t('hero.title')}
              </h1>

              <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
                <span translate="no" className="font-medium text-foreground">
                  NvcLab
                </span>{' '}
                {t('hero.subtitle')}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#products"
                  className={cn(
                    buttonVariants({ size: 'lg' }),
                    'h-10 bg-emerald-500 px-4 text-zinc-950 hover:bg-emerald-400',
                  )}
                >
                  {t('hero.ctaProducts')}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
                <a
                  href="#open-source"
                  className={cn(
                    buttonVariants({ size: 'lg', variant: 'outline' }),
                    'h-10 border-border bg-card/60 px-4 hover:bg-accent',
                  )}
                >
                  <GitBranch className="size-4" aria-hidden="true" />
                  {t('hero.ctaOpenSource')}
                </a>
              </div>
            </div>

            <dl className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {HERO_METRICS.map((metric) => (
                <div
                  key={metric.key}
                  className="rounded-xl border border-border/70 bg-card/60 p-4 backdrop-blur-sm"
                >
                  <dt className="text-xs text-muted-foreground">
                    {t(`hero.metrics.${metric.key}`)}
                  </dt>
                  <dd className="mt-1 font-mono text-2xl font-semibold tabular-nums text-foreground sm:text-3xl">
                    {metric.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Live Products */}
        <section id="products" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-emerald-400">
                {t('products.eyebrow')}
              </p>
              <h2 className="mt-2 text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
                {t('products.title')}
              </h2>
            </div>
            <p className="max-w-md text-sm text-muted-foreground">{t('products.subtitle')}</p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {LIVE_PRODUCTS.map((product) => {
              const highlights = t(`products.items.${product.id}.highlights`, {
                returnObjects: true,
              }) as string[];
              const tags = t(`products.items.${product.id}.tags`, {
                returnObjects: true,
              }) as string[];

              const isIndigo = product.accent === 'indigo';
              const isAmber = product.accent === 'amber';
              const isWip = product.status === 'wip';

              return (
                <Card
                  key={product.id}
                  className={cn(
                    'group relative flex flex-col overflow-hidden border-border/75 bg-card/55 backdrop-blur-md transition-all duration-300',
                    isIndigo
                      ? 'hover:border-indigo-500/45 hover:shadow-[0_0_40px_-15px_rgba(99,102,241,0.35)]'
                      : isAmber
                        ? 'hover:border-amber-500/45 hover:shadow-[0_0_40px_-15px_rgba(249,179,28,0.32)]'
                        : 'hover:border-emerald-500/45 hover:shadow-[0_0_40px_-15px_rgba(16,185,129,0.3)]',
                  )}
                >
                  <div
                    aria-hidden="true"
                    className={cn(
                      'pointer-events-none absolute inset-x-0 top-0 h-28 opacity-70 transition-opacity duration-300 group-hover:opacity-100',
                      isIndigo
                        ? 'bg-gradient-to-b from-indigo-500/12 via-indigo-500/[0.03] to-transparent'
                        : isAmber
                          ? 'bg-gradient-to-b from-amber-500/14 via-orange-500/[0.04] to-transparent'
                          : 'bg-gradient-to-b from-emerald-500/12 via-emerald-500/[0.03] to-transparent',
                    )}
                  />
                  <CardHeader className="relative">
                    <div className="flex items-center justify-between gap-2">
                      <Badge
                        variant="secondary"
                        className="border border-border/80 bg-background/80 font-mono text-xs text-muted-foreground"
                      >
                        {t(`products.items.${product.id}.category`)}
                      </Badge>
                      <span
                        className={cn(
                          'inline-flex items-center gap-1.5 font-mono text-xs',
                          isWip ? 'text-amber-400' : 'text-emerald-400',
                        )}
                      >
                        <span
                          className={cn(
                            'size-1.5 rounded-full',
                            isWip ? 'bg-amber-400' : 'bg-emerald-400',
                          )}
                          aria-hidden="true"
                        />
                        {isWip ? t('products.statusWip') : t('products.statusLive')}
                      </span>
                    </div>

                    <div className="mt-4 flex items-center gap-3.5">
                      <div
                        className={cn(
                          'size-12 shrink-0 overflow-hidden rounded-xl border border-white/15 shadow-md',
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
                        <CardTitle className="text-2xl font-semibold tracking-tight" translate="no">
                          {product.name}
                        </CardTitle>
                        <CardDescription className="mt-0.5 text-sm font-medium text-foreground/80">
                          {t(`products.items.${product.id}.tagline`)}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="flex-1 space-y-5">
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {t(`products.items.${product.id}.description`)}
                    </p>

                    <ul className="space-y-2">
                      {highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2.5 text-sm text-foreground/90"
                        >
                          <CheckCircle2
                            className={cn(
                              'mt-0.5 size-4 shrink-0',
                              isAmber ? 'text-amber-400' : 'text-emerald-400',
                            )}
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="outline"
                          className="border-border/80 bg-background/60 font-mono text-[11px] font-normal text-muted-foreground"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>

                  <CardFooter className="flex items-center justify-between border-t border-border/60 pt-4">
                    <span className="font-mono text-xs text-muted-foreground" translate="no">
                      {product.displayHost}
                    </span>
                    <a
                      href={product.url}
                      target="_blank"
                      rel="noreferrer"
                      className={buttonVariants({ size: 'sm', variant: 'secondary' })}
                    >
                      {t('products.launch', { name: product.name })}
                      <ExternalLink className="size-3.5" aria-hidden="true" />
                    </a>
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        </section>

        <Separator className="mx-auto max-w-6xl bg-border/60" />

        {/* Open Source */}
        <section id="open-source" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-emerald-400">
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
              className={cn(
                buttonVariants({ variant: 'outline', size: 'sm' }),
                'w-fit border-border bg-card/60',
              )}
            >
              {t('openSource.viewAll')}
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {OPEN_SOURCE_REPOS.map((repo) => (
              <Card
                key={repo.fullName}
                className="flex flex-col border-border/75 bg-card/55 backdrop-blur-md transition-colors hover:border-emerald-500/40"
              >
                <CardHeader>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <GitBranch className="size-4 text-emerald-400" aria-hidden="true" />
                    <span className="font-mono text-xs" translate="no">
                      {repo.fullName}
                    </span>
                  </div>
                  <CardTitle className="mt-2 text-lg" translate="no">
                    {repo.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t(`openSource.items.${repo.key}`)}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {repo.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="outline"
                        className="border-border/70 bg-background/60 font-mono text-[11px] font-normal text-muted-foreground"
                        translate="no"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="border-t border-border/60 pt-4">
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-400 transition-colors hover:text-emerald-300 focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {t('openSource.inspect')}
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/60 bg-card/30 backdrop-blur-sm">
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
              href="mailto:help@nvclab.com"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Mail className="size-3.5" aria-hidden="true" />
              <span translate="no">help@nvclab.com</span>
            </a>
            <span className="text-xs text-muted-foreground/70" translate="no">
              © {currentYear} NvcLab
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
