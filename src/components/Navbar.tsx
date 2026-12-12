import { Activity, ArrowUpRight, Globe, Terminal } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { buttonVariants } from '@/components/ui/button';
import {
  normalizeLanguage,
  setAppLanguage,
  SUPPORTED_LANGUAGES,
} from '@/i18n';
import { cn } from '@/lib/utils';

export function Navbar() {
  const { t, i18n } = useTranslation();
  const currentLang = normalizeLanguage(i18n.resolvedLanguage);

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-emerald-500 focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-zinc-950 focus:outline-none"
      >
        {t('nav.skipToContent')}
      </a>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#"
          className="group inline-flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          translate="no"
        >
          <span className="flex size-8 items-center justify-center overflow-hidden rounded-lg border border-white/15 bg-[#101012] shadow-sm transition-colors group-hover:border-emerald-500/60">
            <img
              src="/brand/nvclab.svg"
              alt="NvcLab"
              width={32}
              height={32}
              className="size-full object-cover"
            />
          </span>
          <span className="text-base font-semibold tracking-tight text-foreground">
            NvcLab
          </span>
        </a>

        <nav aria-label={t('nav.primaryLabel')} className="hidden items-center gap-6 md:flex">
          <a
            href="#products"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {t('nav.products')}
          </a>
          <a
            href="#open-source"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {t('nav.openSource')}
          </a>
          <a
            href="https://status.nvclab.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-emerald-400 focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Activity className="size-3.5 text-emerald-400" aria-hidden="true" />
            {t('nav.status')}
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label={t('nav.languageLabel')}
            className="inline-flex items-center rounded-lg border border-border/80 bg-card/70 p-0.5"
            translate="no"
          >
            <Globe className="ml-1.5 mr-1 size-3.5 text-muted-foreground" aria-hidden="true" />
            {SUPPORTED_LANGUAGES.map((lng) => {
              const active = currentLang === lng;
              return (
                <button
                  key={lng}
                  type="button"
                  onClick={() => setAppLanguage(lng)}
                  aria-pressed={active}
                  className={cn(
                    'rounded-md px-2 py-1 font-mono text-xs font-medium uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                    active
                      ? 'bg-emerald-500 text-zinc-950'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {lng}
                </button>
              );
            })}
          </div>

          <a
            href="https://github.com/NVCLab"
            target="_blank"
            rel="noreferrer"
            className={cn(
              buttonVariants({ variant: 'outline', size: 'sm' }),
              'border-border/80 bg-card/60 hover:bg-accent',
            )}
          >
            <Terminal className="size-3.5" aria-hidden="true" />
            <span className="hidden sm:inline" translate="no">
              GitHub
            </span>
            <ArrowUpRight className="size-3.5 opacity-70" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}
