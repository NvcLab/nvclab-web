import {
  Activity,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Cpu,
  ExternalLink,
  GitBranch,
  Layers,
  Mail,
  MessageSquare,
  Server,
  Shield,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ArchitectureDiagram } from '@/components/ArchitectureDiagram';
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  HERO_METRICS,
  LIVE_PRODUCTS,
  OPEN_SOURCE_REPOS,
  STACK_DOMAIN_IDS,
  type StackDomainId,
} from '@/data/nvclab';
import { cn } from '@/lib/utils';

interface StackItemTranslation {
  name: string;
  role: string;
}

const DOMAIN_ICONS: Record<StackDomainId, typeof Cpu> = {
  backend: Cpu,
  frontend: Code2,
  infrastructure: Shield,
};

export function App() {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <main id="main-content">
        {/* Hero */}
        <section className="bg-engineering-grid relative border-b border-border/70">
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
                  href="#architecture"
                  className={cn(
                    buttonVariants({ size: 'lg', variant: 'outline' }),
                    'h-10 border-border bg-card/60 px-4 hover:bg-accent',
                  )}
                >
                  <Layers className="size-4" aria-hidden="true" />
                  {t('hero.ctaArchitecture')}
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

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {LIVE_PRODUCTS.map((product) => {
              const highlights = t(`products.items.${product.id}.highlights`, {
                returnObjects: true,
              }) as string[];

              return (
                <Card
                  key={product.id}
                  className="flex flex-col border-border/80 bg-card/70 transition-colors hover:border-emerald-500/40"
                >
                  <CardHeader>
                    <div className="flex items-center justify-between gap-2">
                      <Badge
                        variant="secondary"
                        className="border border-border/80 bg-background/80 font-mono text-xs text-muted-foreground"
                      >
                        {t(`products.items.${product.id}.category`)}
                      </Badge>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-400">
                        <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                        {t('products.statusLive')}
                      </span>
                    </div>

                    <CardTitle className="mt-3 text-2xl font-semibold tracking-tight" translate="no">
                      {product.name}
                    </CardTitle>
                    <CardDescription className="text-sm font-medium text-foreground/80">
                      {t(`products.items.${product.id}.tagline`)}
                    </CardDescription>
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
                            className="mt-0.5 size-4 shrink-0 text-emerald-400"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {product.stack.map((tech) => (
                        <Badge
                          key={tech}
                          variant="outline"
                          className="border-border/80 bg-background/60 font-mono text-[11px] font-normal text-muted-foreground"
                          translate="no"
                        >
                          {tech}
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

        {/* Architecture & Stack */}
        <section id="architecture" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-wider text-emerald-400">
              {t('architecture.eyebrow')}
            </p>
            <h2 className="mt-2 text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
              {t('architecture.title')}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {t('architecture.subtitle')}
            </p>
          </div>

          <div className="mt-8">
            <ArchitectureDiagram />
          </div>

          <div className="mt-8">
            <Tabs defaultValue="backend" className="w-full">
              <TabsList className="grid h-auto w-full grid-cols-1 gap-1 bg-card/80 p-1 sm:grid-cols-3">
                {STACK_DOMAIN_IDS.map((domainId) => {
                  const Icon = DOMAIN_ICONS[domainId];
                  return (
                    <TabsTrigger key={domainId} value={domainId} className="gap-2 py-2.5 text-sm">
                      <Icon className="size-4" aria-hidden="true" />
                      {t(`architecture.domains.${domainId}.label`)}
                    </TabsTrigger>
                  );
                })}
              </TabsList>

              {STACK_DOMAIN_IDS.map((domainId) => {
                const items = t(`architecture.domains.${domainId}.items`, {
                  returnObjects: true,
                }) as StackItemTranslation[];

                return (
                  <TabsContent key={domainId} value={domainId} className="mt-4">
                    <Card className="border-border/80 bg-card/60">
                      <CardHeader>
                        <CardTitle className="text-lg">
                          {t(`architecture.domains.${domainId}.label`)}
                        </CardTitle>
                        <CardDescription>
                          {t(`architecture.domains.${domainId}.summary`)}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                          {items.map((item) => (
                            <div
                              key={item.name}
                              className="rounded-lg border border-border/70 bg-background/60 p-3.5"
                            >
                              <p
                                className="font-mono text-sm font-medium text-foreground"
                                translate="no"
                              >
                                {item.name}
                              </p>
                              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                                {item.role}
                              </p>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                );
              })}
            </Tabs>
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

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {OPEN_SOURCE_REPOS.map((repo) => (
              <Card
                key={repo.fullName}
                className="flex flex-col border-border/80 bg-card/60 transition-colors hover:border-emerald-500/40"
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
      <footer className="border-t border-border/70 bg-card/30">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Server className="size-4 text-emerald-400" aria-hidden="true" />
              <span className="font-semibold tracking-tight" translate="no">
                NvcLab
              </span>
            </div>
            <p className="text-xs text-muted-foreground">{t('footer.tagline')}</p>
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
